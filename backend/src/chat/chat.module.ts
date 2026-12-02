import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway.js';
import { MessagesService } from './messages.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js'
import { FriendReqtModule } from '../friendReq/friendReq.module.js';
import { ChatController } from './chat.controller.js';
import { UsersModule } from '../users/users.module.js';
import { StatusModule } from '../statusUser/status.model.js';
import { DashboardModule } from '../dashboard/dashboard.module.js';



@Module({
  imports: [PrismaModule, FriendReqtModule, UsersModule, StatusModule, DashboardModule],
  controllers: [ChatController],
  providers: [ChatGateway, MessagesService, JwtService],
  exports: [MessagesService],
})
export class ChatModule {}