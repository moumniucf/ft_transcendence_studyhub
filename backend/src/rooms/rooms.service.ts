import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreatRoomDto } from "./dto/rooms.dto.js";
import { ChatType } from "../generated/prisma/enums.js";
import { FilesService } from "../files/files.service.js";


@Injectable()
export class CreatRoomService {
    constructor(
        private prisma: PrismaService,
        private readonly filesService: FilesService,
    ) { }

    async creatroom(userId: string, dto: CreatRoomDto) {
        const room = await this.prisma.room.create({
            data: {
                name: dto.name,
                description: dto.description,
                category: dto.category,
                owner: { connect: { id: userId } },
                note: {
                    create: {
                        content: [
                            { type: "paragraph", "content": "No notes added yet, try click on edit notes to add some" },
                            { type: "paragraph", "content": [] }
                        ]
                    }
                },
                chat: {
                    create: {
                        type: ChatType.ROOM,
                    }
                }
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
    };
    async joinRoom(roomId: string, userId: string) {
        const memberSelect = { userId: true, isJoined: true, joinedAt: true, room: { select: { chatId: true } } };
        const existing = await this.prisma.members.findFirst({ where: { roomId, userId } });

        let data = null;

        if (existing) {
            if (existing.isJoined) {
                return {
                    userId: existing.userId,
                    isJoined: existing.isJoined,
                    joinedAt: existing.joinedAt,
                }
            }
            data = await this.prisma.members.update({
                where: { id: existing.id },
                data: {
                    isJoined: true,
                    joinedAt: new Date(),
                    leftedAt: null,
                },
                select: memberSelect,
            })
        }
        else {
            data = await this.prisma.members.create({
                data: {
                    roomId,
                    userId,
                    isJoined: true,
                    joinedAt: new Date(),
                },
                select: memberSelect,
            })
        }

        const chatParticipant = await this.prisma.chatParticipant.create({
            data: {
                chatId: data.room.chatId,
                userId: userId,
            },
        });
        return data;
    }

    async getAllRoomsByQuery(userId: string, q: string | undefined, page: number) {
        if (!q) return [];
        if (page <= 0) throw new BadRequestException({ code: "invalid_queries", message: "Validation failed (must be greater than 0)" }) //!
        if (typeof q !== 'string') throw new BadRequestException({ code: "invalid_queries", message: "Search query must be a string" }) //!
        const n = 6;
        q = q.replaceAll("\\", "\\\\").replaceAll("%", "\\%").replaceAll("_", "\\_");

        const match = { contains: q, mode: "insensitive" as const };
        const skip = (page - 1) * n;
        const joined = { name: match, members: { some: { userId } } };
        const notJoined = { name: match, members: { none: { userId } } };
        const count = await this.prisma.room.count({ where: joined });
        const first = await this.prisma.room.findMany({
            where: joined,
            include: { members: true },
            orderBy: { id: 'asc' },
            skip,
            take: n
        });
        const rest = await this.prisma.room.findMany({
            where: notJoined,
            include: { members: true },
            orderBy: { id: 'asc' },
            skip: Math.max(0, skip - count),
            take: n - first.length
        });

        const data = [
            ...first.map((room) => ({ ...room })),
            ...rest.map((room) => ({ ...room })),
        ];
        const total = await this.prisma.room.count({ where: { name: match } });

        return { data, total };
    }

    async getAllRooms(userId: string) {
        return this.prisma.room.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                members: {
                    where: {
                        isJoined: true,
                        userId: userId,
                    },
                    select: {
                        isJoined: true,
                        userId: true,
                    }
                }
            }
        });
    }
    async getRoomInfo(roomId: string, userId: string) {
        if (!roomId)
            return Error;
        return await this.prisma.room.findUnique({
            where: {
                id: roomId,
                members: {
                    some: { userId }
                }
            },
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
        if (!room)
            throw new NotFoundException("Id Not Found");
        if (room.ownerId != userId)
            throw new ForbiddenException({ message: "Only the room owner can delete this room", code: "NOT_ROOM_OWNER" });

        const storageKeys = await this.filesService.getRoomFileStorageKeys(id);
        const deletedRoom = await this.prisma.room.delete({ where: { id } });
        await this.filesService.removePhysicalFiles(storageKeys);
        return deletedRoom;
    }
    async leaveRoom(roomId: string, userId: string) {
        const existing = await this.prisma.members.findFirst({ where: { roomId, userId, isJoined: true } });
        if (!existing)
            throw new BadRequestException("User is not a member of this room");
        const roomUpdate = await this.prisma.members.update({
            where: { id: existing.id },
            data: {
                isJoined: false,
                leftedAt: new Date(),
            },
            select: {
                userId: true,
                isJoined: true,
                leftedAt: true,
                room: {
                    select: {
                        chatId: true,
                    }
                }
            }
        });

        await this.prisma.chatParticipant.deleteMany({
            where: {
                userId: userId,
                chatId: roomUpdate.room.chatId,
            },
        });

        return roomUpdate;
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
    async getRoomMembers(roomId: string, userId: string) {
        const room = await this.prisma.room.findUnique({
            where: {
                id: roomId,
                members: {
                    some: { userId },
                }
            },
            select: {
                ownerId: true,
                members: {
                    select: {
                        user: {
                            select: {
                                id: true,
                                fullname: true,
                                username: true,
                                email: true,
                                avatar: true
                            }
                        }
                    }
                }
            },
        });

        return {
            ownerId: room?.ownerId,
            members: room?.members.map((m) => m.user),
        };
    }
}
