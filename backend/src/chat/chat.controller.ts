// import { Controller, Get, Post, Delete, Put, Param, Query, Req, BadRequestException, UnauthorizedException, ForbiddenException } from "@nestjs/common";
// import { MessagesService } from "./messages.service.js";
// import { User } from "../auth/decorator/user.decorator.js";
// import { Ack } from "@nestjs/websockets";

// @Controller('/chats')
// export class ChatController {

// 	constructor(readonly messagesService: MessagesService) { }

// 	@Get()
// 	async getUserChats(@Req() req: any) {
// 		const userId = req.user.id;
// 		return this.messagesService.getUserChats(userId);
// 	}

// 	@Get(':chatId/messages')
// 	async getChatHistory(
// 		@Param('chatId') chatId: string,
// 		@User() userId: string,
// 		@Query('limit') limit?: string,
// 		@Query('cursor') cursor?: string,
// 	) {

// 		const take = limit ? parseInt(limit, 10) : 50;
// 		const access = await this.messagesService.validateParticipant(userId, chatId);
// 		if (!access) {
// 			throw new ForbiddenException(
// 				'You do not have access to this chat'
// 			);
// 		}

// 		return await this.messagesService.getChatHistory(chatId, take, cursor);
// 	}
	
// 	@Post('direct/:targetUserId')
// 	async startDirectChat(
// 		@Req() req: any,
// 		@User() userId: string,
// 		@Param('targetUserId') targetUserId: string,
// 	) {
// 		if (!userId) {
// 			throw new UnauthorizedException();
// 		}

// 		if (userId === targetUserId) {
// 			throw new BadRequestException(
// 				"You can't have a conversation with yourself"
// 			);
// 		}

// 		return this.messagesService.getOrCreateDirectChat(
// 			userId,
// 			targetUserId
// 		);
// 	}

// }