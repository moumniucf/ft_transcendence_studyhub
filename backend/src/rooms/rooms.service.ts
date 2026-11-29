import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreatRoomDto } from "./dto/rooms.dto.js";
import { throwError } from "rxjs";


@Injectable()
export class CreatRoomService{
    constructor(private prisma: PrismaService) {}
    async creatroom(userId :string, dto: CreatRoomDto){
        const room = await this.prisma.room.create({
            data: {
                name: dto.name,
                description: dto.description,
                category: dto.category,
                chat: {
                    create: {
                        type: 'ROOM',
                    }
                }
                // room: {
                // create: {
                //     userid: id,
                // }}
            },
            include: {
                chat: true, 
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
    async getAllRooms(){
        return await this.prisma.room.findMany({
            orderBy: {createdAt: 'desc'},
        });
    }
    async deleteroom(id: string) {
        const room = await this.prisma.room.findUnique({where: {id}});
        if (!room)
            throw new NotFoundException("ID NOT FOUND");
        return this.prisma.room.delete({where: {id}});
    }
}