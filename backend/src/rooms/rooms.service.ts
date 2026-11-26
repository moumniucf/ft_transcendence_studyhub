import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreatRoomDto } from "./dto/rooms.dto.js";


@Injectable()
export class CreatRoomService{
    constructor(private prisma: PrismaService) {}
    async creatroom(id :string, dto: CreatRoomDto){
        return this.prisma.room.create({
            data: {
                name: dto.name,
                description: dto.description,
                category: dto.category,
                room: {
                create: {
                    userid: id,
                }}
            },
        });
    }
    async getAllRooms(){
        return this.prisma.room.findMany({
            orderBy: {createdAt: 'desc'},
        });
    }
    async deleteroom(id: string) {
        return (message: "room deleted succefly");
    }
}