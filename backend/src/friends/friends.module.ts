import { Module } from "@nestjs/common";
import { FriendsController } from "./friends.controller.js";
import { FriendsService } from "./friends.service.js";
import { PrismaModule } from "../prisma/prisma.module.js";

@Module({
	controllers: [FriendsController],
	providers: [FriendsService],
	imports: [PrismaModule]
})
export class FriendsModule { }