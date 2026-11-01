import { BadRequestException, Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Query } from "@nestjs/common";
import { FriendsService } from "./friends.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { ApiResponse } from "@nestjs/swagger";
import { FriendsDto } from "./dtos/friends.dto.js";
import { TotalUsersResDto } from "../users/dtos/get-users.dto.js";

@Controller()
export class FriendsController {
	constructor(private friends: FriendsService) { }

	@Get('friends')
	@ApiResponse({type: FriendsDto})
	getMyFriends(
		@User("id") id: string,
		@Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number
	) {
		if (page <= 0) throw new BadRequestException("Validation failed (must be greater than 0)");
		return this.friends.getMyFriends(id, page);
	}

	@Get('number-friends')
	@ApiResponse({type: TotalUsersResDto})
	numberOfFriends(@User("id") id: string) {
		return this.friends.numberOfFriends(id);
	}

	@Delete('delete-friend/:id')
	deleteFriend(@Param('id', ParseUUIDPipe) id: string, @User("id") currId: string) {
		return this.friends.deleteFriend(id, currId);
	}
}