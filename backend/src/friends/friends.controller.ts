import { Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Query } from "@nestjs/common";
import { FriendsService } from "./friends.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { ApiResponse } from "@nestjs/swagger";
import { FriendsDto } from "./dtos/friends.dto.js";
import { GetUsersResDto, TotalUsersResDto } from "../users/dtos/get-users.dto.js";
import { StatusService } from "../statusUser/status.service.js";
import { MessagesService } from "../chat/messages.service.js";
import { freemem } from "os";

@Controller()
export class FriendsController {
	constructor(private friends: FriendsService,
		private statusService: StatusService,
		private messagesService: MessagesService) { }

	@Get('all-friends')
	@ApiResponse({ type: GetUsersResDto })
	async getAllMyFriends(@User("id") id: string) {
		
		let friends = await this.friends.getAllMyFriends(id);

		const friendsIds = friends.data.map(friend => friend.id);

		let lastMessages = await this.messagesService.getLastMessagesUsers(id, friendsIds);

		const messageMap = new Map();

		for (const lastMsg of lastMessages)
		{
			const friendId = lastMsg.participants[0].userId;

			if (friendId)
				messageMap.set(friendId, lastMsg.lastMessage);
		}

		friends.data = friends.data.map(friend => ({
			...friend,
			status: this.statusService.getStatus(friend.id),
			lastMessage: messageMap.get(friend.id),
		}));


		return friends;
	}

	@Get('friends')
	@ApiResponse({ type: FriendsDto })
	getMyFriends(
		@User("id") id: string,
		@Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number
	) {
		return this.friends.getMyFriends(id, page);
	}

	@Get('number-friends')
	@ApiResponse({ type: TotalUsersResDto })
	numberOfFriends(@User("id") id: string) {
		return this.friends.numberOfFriends(id);
	}

	@Delete('delete-friend/:id')
	deleteFriend(@Param('id', ParseUUIDPipe) id: string, @User("id") currId: string) {
		return this.friends.deleteFriend(id, currId);
	}
}