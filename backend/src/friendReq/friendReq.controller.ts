import { Controller, Delete, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { FriendReqService } from "./friendReq.service.js";
import { Public } from "../auth/decorator/public.decorator.js";

@Controller()
@Public()
export class FriendReqController {
	constructor(private friendReq: FriendReqService) { }

	@Get('friend-req')
	getFriendRequest() {
		return this.friendReq.getFriendRequest();
	}

	@Post('accept/:id')
	acceptFriend(@Param('id') receiverId: string) {
		return this.friendReq.acceptFriend(receiverId);
	}

	@Delete('reject/:id')
	rejectFriend(@Param('id') receiverId: string) {
		return this.friendReq.rejectFriend(receiverId);
	}
}