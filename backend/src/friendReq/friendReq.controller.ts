import { Controller, Delete, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { FriendReqService } from "./friendReq.service.js";
import { Public } from "../auth/decorator/public.decorator.js";
import { currentUser } from "../auth/decorator/current-user.decorator.js";
import type { PayloadType } from "../utils/types.js";

@Controller()
//@Public()
export class FriendReqController {
	constructor(private friendReq: FriendReqService) { }

	@Get('friend-req')
	getFriendRequest(@currentUser() current: PayloadType) {
		return this.friendReq.getFriendRequest(current.id);
	}

	@Post('accept/:id')
	acceptFriend(@Param('id') senderId: string, @currentUser() current: PayloadType) {
		return this.friendReq.acceptFriend(senderId, current.id);
	}

	@Delete('reject/:id')
	rejectFriend(@Param('id') senderId: string, @currentUser() current: PayloadType) {
		return this.friendReq.rejectFriend(senderId, current.id);
	}
}