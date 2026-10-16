import { Controller, Delete, Get, Param, ParseUUIDPipe, Post } from "@nestjs/common";
import { FriendReqService } from "./friendReq.service.js";
import { User } from "../auth/decorator/user.decorator.js";

@Controller()
export class FriendReqController {
	constructor(private friendReq: FriendReqService) { }

	@Post("send-req/:id")
	sendRequest(@Param('id', ParseUUIDPipe) receiverId: string, @User("id") currentId: string) {
		return this.friendReq.sendRequest(receiverId, currentId);
	}

	@Get('friend-req')
	getFriendRequest(@User("id") id: string) {
		return this.friendReq.getFriendRequest(id);
	}

	@Post('accept/:id')
	acceptFriend(@Param('id', ParseUUIDPipe) id: string, @User("id") currId: string) {
		return this.friendReq.acceptFriend(id, currId);
	}

	@Delete('reject/:id')
	rejectFriend(@Param('id', ParseUUIDPipe) id: string, @User("id") currId: string) {
		return this.friendReq.rejectFriend(id, currId);
	}
}