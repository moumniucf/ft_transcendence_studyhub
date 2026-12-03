import { Module } from "@nestjs/common";
import { RoomsController } from "./../rooms/rooms.controller.js"
import {CreatRoomService} from "./../rooms/rooms.service.js"
import { PrismaModule } from "../prisma/prisma.module.js";
import { FilesModule } from "../files/files.module.js";

@Module({
    imports: [PrismaModule, FilesModule],
    controllers: [RoomsController],
    providers:[CreatRoomService],
    exports: [CreatRoomService],
})
export class RoomsModule {}