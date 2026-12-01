import { Module } from "@nestjs/common";
import { UsersController } from "./users.controller.js";
import { UsersService } from "./users.service.js";
import { PrismaModule } from "../prisma/prisma.module.js";
import { FriendReqtModule } from "../friendReq/friendReq.module.js";
import { FilesModule } from "../files/files.module.js";
import { RoomsModule } from "../rooms/rooms.module.js";

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  imports: [PrismaModule, FriendReqtModule, FilesModule, RoomsModule],
  exports: [UsersService]
})
export class UsersModule {}