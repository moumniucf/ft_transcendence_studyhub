import { Controller, Delete, Get, Param } from "@nestjs/common";
import { currentUser } from "../auth/decorator/current-user.decorator.js";
import type { PayloadType } from "../utils/types.js";
import { FriendsService } from "./friends.service.js";

@Controller()
export class FriendsController {
	constructor(private friends: FriendsService) { }

	@Get('get-friends')
	getMyFriends(@currentUser() current: PayloadType) {
		return this.friends.getMyFriends(current.id);
	}

	@Delete('delete-friend/:id')
	deleteFriend(@Param('id') id: string, @currentUser() current: PayloadType) {
		return this.friends.deleteFriend(id, current.id);
	}
}