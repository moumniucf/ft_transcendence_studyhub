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
}

export class TotalUsersResDto {
	@ApiProperty()
	total: number
}