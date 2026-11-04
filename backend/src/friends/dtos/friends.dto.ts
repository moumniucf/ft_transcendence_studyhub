import { ApiProperty } from "@nestjs/swagger";
import { GetUsersResDto } from "../../users/dtos/get-users.dto.js";

export class FriendsDto {
	@ApiProperty()
	id: string

	@ApiProperty()
	user1: GetUsersResDto

	@ApiProperty()
	user2: GetUsersResDto
}
