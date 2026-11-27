import { Controller, Get, Post, Delete, Put, Param, Query, Req } from "@nestjs/common";
import { MessagesService } from "./messages.service.js";
import { User } from "../auth/decorator/user.decorator.js";

@Controller('/chats')
export class ChatController {

	constructor(readonly messagesService: MessagesService) { }

	@Get()
	async getUserChats(@Req() req: any) {
		const userId = req.user.id;
		return this.messagesService.getUserChats(userId);
	}

	@Get(':chatId/messages')
	async getChatHistory(
		@Param('chatId') chatId: string,
		@Query('limit') limit?: string,
		@Query('cursor') cursor?: string,
	) {
		const take = limit ? parseInt(limit, 10) : 50;
		return this.messagesService.getChatHistory(chatId, take, cursor);
	}
	
	@Post('direct/:targetUserId')
	async startDirectChat(
		@User() userId: string,
		@Param('targetUserId') targetUserId: string,
	) {
		return this.messagesService.getOrCreateDirectChat(userId, targetUserId);
	}

}