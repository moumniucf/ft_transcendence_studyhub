import { Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Query } from "@nestjs/common";
import { FriendsService } from "./friends.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { ApiResponse } from "@nestjs/swagger";
import { FriendsDto } from "./dtos/friends.dto.js";
import { GetUsersResDto, TotalUsersResDto } from "../users/dtos/get-users.dto.js";

@Controller()
export class FriendsController {
	constructor(private friends: FriendsService) { }

	@Get('all-friends')
	@ApiResponse({ type: GetUsersResDto })
	getAllMyFriends(@User("id") id: string) {
		return this.friends.getAllMyFriends(id);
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