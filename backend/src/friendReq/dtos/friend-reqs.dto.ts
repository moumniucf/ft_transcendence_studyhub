import { ApiProperty } from "@nestjs/swagger";
import { GetUsersResDto } from "../../users/dtos/get-users.dto.js";

export class FriendReqDto {
	@ApiProperty()
	id: string

	@ApiProperty()
	sender: GetUsersResDto

	@ApiProperty()
	receiver: GetUsersResDto
}