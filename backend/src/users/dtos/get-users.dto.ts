import { ApiProperty } from "@nestjs/swagger";

export class GetUsersResDto {
	@ApiProperty()
	id: string

	@ApiProperty()
	username: string

	@ApiProperty()
	fullname: string

	@ApiProperty()
	avatar: string

	@ApiProperty()
	isBlocked: boolean
}

export class TotalUsersResDto {
	@ApiProperty()
	total: number
}