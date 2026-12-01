import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway.js';
import { MessagesService } from './messages.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js'
import { FriendReqtModule } from '../friendReq/friendReq.module.js';
import { UsersModule } from '../users/users.module.js';


@Module({
  imports: [PrismaModule, FriendReqtModule, UsersModule],
  providers: [ChatGateway, MessagesService, JwtService],
  exports: [MessagesService],
})
export class ChatModule {}