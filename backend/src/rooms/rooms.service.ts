import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreatRoomDto } from "./dto/rooms.dto.js";
import { ChatType } from "../generated/prisma/enums.js";


@Injectable()
export class CreatRoomService {
    constructor(private prisma: PrismaService) { }
    async creatroom(userId: string, dto: CreatRoomDto) {
        const room = await this.prisma.room.create({
            data: {
                name: dto.name,
                description: dto.description,
                category: dto.category,
                ownerId: userId,
                chat: {
                    create: {
                        type: ChatType.ROOM,
                    }
                },
                noteId: {
                    create: {
                        ownerId: userId,
                    }
                },
            },
            include: {
                chat: true,
                noteId: true,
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
        const memberSelect = { userId: true, isJoined: true, joinedAt: true };
        const existing = await this.prisma.members.findFirst({ where: { roomId, userId } });
        const max = await this.prisma.room.findUnique({where:{id:roomId},
        select:{
            maxMembers:true,
            _count:{
                select:{members:{where:{isJoined:true}}},
            }
        }})
        if (!max) throw new NotFoundException("Room not found");
        if(max._count.members >= max.maxMembers)
            throw new ForbiddenException({ message: "Room Is Full", code: "ROOM_IS_FULL" });
        if (existing) {
            if (existing.isJoined) {
                return {
                    userId: existing.userId,
                    isJoined: existing.isJoined,
                    joinedAt: existing.joinedAt,
                }
            }
            return this.prisma.members.update({
                where: { id: existing.id },
                data: {
                    isJoined: true,
                    joinedAt: new Date(),
                    leftedAt: null,
                },
                select: memberSelect,
            })
        }
        if(max._count.members >= max.maxMembers)
            throw new ForbiddenException({ message: "Room Is Full", code: "ROOM_IS_FULL" });
        return this.prisma.members.create({
            data: {
                roomId,
                userId,
                isJoined: true,
                joinedAt: new Date()
            },
            select: memberSelect,
        })
    }
    async getAllRooms(userId:string) {
        return this.prisma.room.findMany({
            orderBy: { createdAt: 'desc' },
            include:{
                members:{
                    where:{
                        isJoined: true,
                        userId: userId,
                    },
                    select:{
                        isJoined:true,
                        userId: true,
                    }
                },
                _count:{
                    select:{
                        members:{
                            where:{
                                isJoined: true,
                            }
                        }
                    }
                }
            }
        });
    }
    async getRoomInfo(roomId: string) {
        if (!roomId)
            return Error;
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
        if (!room)
            throw new NotFoundException("Id Not Found");
        if (room.ownerId != userId)
            throw new ForbiddenException({ message: "Only the room owner can delete this room", code: "NOT_ROOM_OWNER" });
        return this.prisma.room.delete({ where: { id } });
    }
    async leaveRoom(roomId: string, userId: string) {
        const existing = await this.prisma.members.findFirst({ where: { roomId, userId, isJoined: true } });
        if (!existing)
            throw new BadRequestException("User is not a member of this room");
        return this.prisma.members.update({
            where: { id: existing.id },
            data: {
                isJoined: false,
                leftedAt: new Date(),
            },
            select:{
                userId:true,
                isJoined:true,
                leftedAt:true,
            }
        })
    }
}
