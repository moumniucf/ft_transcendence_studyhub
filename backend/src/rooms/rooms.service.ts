import {
    BadRequestException,
    ForbiddenException,
    Injectable,
    NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreatRoomDto } from "./dto/rooms.dto.js";
import { ChatType } from "../generated/prisma/enums.js";
import { FilesService } from "../files/files.service.js";
import { UpdateRoomDto } from "./dto/rooms.dto.js";

@Injectable()
export class CreatRoomService {
    constructor(
        private prisma: PrismaService,
        private readonly filesService: FilesService,
    ) { }

    async creatroom(userId: string, dto: CreatRoomDto) {
        const roomcount = await this.prisma.room.count({ where: { ownerId: userId } });
        if (roomcount >= 7)
            throw new ForbiddenException({ code: "MAX_ROOM" });
        const room = await this.prisma.room.create({
            data: {
                name: dto.name,
                description: dto.description,
                category: dto.category,
                owner: { connect: { id: userId } },
                note: {
                    create: {
                        content: [
                            {
                                type: "paragraph",
                                content:
                                    "No notes added yet, try click on edit notes to add some",
                            },
                            { type: "paragraph", content: [] },
                        ],
                    },
                },
                chat: {
                    create: {
                        type: ChatType.ROOM,
                    },
                },
            },
            include: {
                chat: true,
                note: true,
            },
        });

        const chatParticipant = await this.prisma.chatParticipant.create({
            data: {
                chatId: room.chatId,
                userId: userId,
            },
        });

        return room;
    }
    async joinRoom(roomId: string, userId: string) {
        const memberSelect = { userId: true, isJoined: true, joinedAt: true };
        const existing = await this.prisma.members.findFirst({
            where: { roomId, userId },
        });
        const max = await this.prisma.room.findUnique({
            where: { id: roomId },
            select: {
                maxMembers: true,
                _count: {
                    select: { members: { where: { isJoined: true } } },
                },
            },
        });
        if (!max) throw new NotFoundException("Room not found");
        if (max._count.members >= max.maxMembers)
            throw new ForbiddenException({
                message: "Room Is Full",
                code: "ROOM_IS_FULL",
            });
        if (existing) {
            if (existing.isJoined) {
                return {
                    userId: existing.userId,
                    isJoined: existing.isJoined,
                    joinedAt: existing.joinedAt,
                };
            }
            return this.prisma.members.update({
                where: { id: existing.id },
                data: {
                    isJoined: true,
                    joinedAt: new Date(),
                    leftedAt: null,
                },
                select: memberSelect,
            });
        }
        if (max._count.members >= max.maxMembers)
            throw new ForbiddenException({
                message: "Room Is Full",
                code: "ROOM_IS_FULL",
            });
        return this.prisma.members.create({
            data: {
                roomId,
                userId,
                isJoined: true,
                joinedAt: new Date(),
            },
            select: memberSelect,
        });
    }
    async getAllRooms(userId: string) {
        const rooms = await this.prisma.room.findMany({
            orderBy: { createdAt: "desc" },
            include: {
                members: {
                    where: {
                        isJoined: true,
                        userId: userId,
                    },
                    select: {
                        isJoined: true,
                        userId: true,
                    },
                },
                _count: {
                    select: {
                        members: {
                            where: {
                                isJoined: true,
                            },
                        },
                    },
                },
            },
        });
        return rooms.map((x) => ({
            ...x,
            isOwner: x.ownerId === userId,
        }));
    }
    async getRoomInfo(roomId: string) {
        if (!roomId) return Error;
        return await this.prisma.room.findUnique({
            where: { id: roomId },
            select: {
                id: true,
                name: true,
                description: true,
                category: true,
                chatId: true,
                ownerId: true,
            },
        });
    }
    async deleteroom(id: string, userId: string) {
        const room = await this.prisma.room.findUnique({ where: { id } });
        if (!room) throw new NotFoundException("Room not found");
        if (room.ownerId != userId)
            throw new ForbiddenException({
                message: "Only the room owner can delete this room",
                code: "NOT_ROOM_OWNER",
            });

        const storageKeys = await this.filesService.getRoomFileStorageKeys(id);
        const deletedRoom = await this.prisma.room.delete({ where: { id } });
        await this.filesService.removePhysicalFiles(storageKeys);
        return deletedRoom;
    }
    async leaveRoom(roomId: string, userId: string) {
        const existing = await this.prisma.members.findFirst({
            where: { roomId, userId, isJoined: true },
        });
        if (!existing)
            throw new BadRequestException("User is not a member of this room");
        return this.prisma.members.update({
            where: { id: existing.id },
            data: {
                isJoined: false,
                leftedAt: new Date(),
            },
            select: {
                userId: true,
                isJoined: true,
                leftedAt: true,
            },
        });
    }
    async getUserJoinedChatIds(userId: string) {
        const data = await this.prisma.room.findMany({
            where: {
                members: {
                    some: {
                        userId: userId,
                        isJoined: true,
                    },
                },
            },
            select: {
                chatId: true,
            },
        });
        return data.map((data) => data.chatId);
    }
    async updateRoomData(roomId: string, userId: string, dto: UpdateRoomDto) {
        const room = await this.prisma.room.findUnique({ where: { id: roomId } });
        if (!room) throw new BadRequestException("Room not found");
        if (room.ownerId != userId)
            throw new ForbiddenException({
                message: "Only the room owner can update this room",
                code: "OWNER_CAN_UPDTAE",
            });
        return this.prisma.room.update({
            where: { id: room.id },
            data: dto,
        });
    }
}
