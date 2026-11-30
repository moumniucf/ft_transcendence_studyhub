import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreatRoomDto } from "./dto/rooms.dto.js";
import { ChatType } from "../generated/prisma/enums.js";
import { FilesService } from "../files/files.service.js";


@Injectable()
export class CreatRoomService{
    constructor(
        private prisma: PrismaService,
        private readonly filesService: FilesService,
    ) {}
 async creatroom(userId :string, dto: CreatRoomDto){
        const room = await this.prisma.room.create({
            data: {
                name: dto.name,
                description: dto.description,
                category: dto.category,
                chat: {
                    create: {
                        type: ChatType.ROOM,
                    }
                },
                note:{
                    create:{
                        ownerId: userId,
                    }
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
    async getroominfo(id: string){
        const roominfo = await this.prisma.room.findUnique({where : {id: id}})
        if (!roominfo)
            throw new NotFoundException("Room Not Found");
        // return this.prisma.room.f
    }
    async getAllRooms(){
        return this.prisma.room.findMany({
            orderBy: {createdAt: 'desc'},
        });
    }
    async deleteroom(id: string) {
        const room = await this.prisma.room.findUnique({where: {id}});

        if (!room)
            throw new NotFoundException("Id Not Found");

        const storageKeys = await this.filesService.getRoomFileStorageKeys(id); //* added for youssef you can remove that comment once you read it

        const deletedRoom = await this.prisma.room.delete({where: {id}});

        await this.filesService.removePhysicalFiles(storageKeys); //* added for youssef you can remove that comment once you read it

        return deletedRoom
    }
}
