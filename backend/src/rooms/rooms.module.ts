import { Module } from "@nestjs/common";
import { RoomsController } from "./../rooms/rooms.controller.js"
import {CreatRoomService} from "./../rooms/rooms.service.js"
import { PrismaModule } from "../prisma/prisma.module.js";

@Module({
    imports: [PrismaModule],
    controllers: [RoomsController],
    providers:[CreatRoomService],
})
export class RoomsModule {}