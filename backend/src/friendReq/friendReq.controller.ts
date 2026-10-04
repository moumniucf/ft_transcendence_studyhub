import { Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { FriendReqService } from "./friendReq.service.js";
import { currentUser } from "../auth/decorator/current-user.decorator.js";
import type { PayloadType } from "../utils/types.js";

@Controller()
export class FriendReqController {
	constructor(private friendReq: FriendReqService) { }

	@Get('friend-req')
	getFriendRequest(@currentUser() current: PayloadType) {
		return this.friendReq.getFriendRequest(current.id);
	}

	@Post('accept/:id')
	acceptFriend(@Param('id') id: string, @currentUser() current: PayloadType) {
		return this.friendReq.acceptFriend(id, current.id);
	}

	@Delete('reject/:id')
	rejectFriend(@Param('id') id: string, @currentUser() current: PayloadType) {
		return this.friendReq.rejectFriend(id, current.id);
	}
}