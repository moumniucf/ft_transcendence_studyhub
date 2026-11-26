import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreatRoomDto } from "./dto/rooms.dto.js";
// import { PrismaClient } from "../generated/prisma/client.js";


@Injectable()
export class CreatRoomService{
    constructor(private prisma: PrismaService) {}
    async creatroom(dto: CreatRoomDto){
        return this.prisma.room.create({
            data: {
                name: dto.name,
                description: dto.description,
                category: dto.category,
            },
        });
    }
    async getAllRooms(){
        return this.prisma.room.findMany({
            orderBy: {createdAt: 'desc'},
        });
    }
}