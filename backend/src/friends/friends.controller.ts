import { Controller, Delete, Get, Param, ParseUUIDPipe } from "@nestjs/common";
import { FriendsService } from "./friends.service.js";
import { User } from "../auth/decorator/user.decorator.js";

@Controller()
export class FriendsController {
	constructor(private friends: FriendsService) { }

	@Get('get-friends')
	getMyFriends(@User("id") id: string) {
		return this.friends.getMyFriends(id);
	}

	@Delete('delete-friend/:id')
	deleteFriend(@Param('id', ParseUUIDPipe) id: string, @User("id") currId: string) {
		return this.friends.deleteFriend(id, currId);
	}
}