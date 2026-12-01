import { ApiProperty } from "@nestjs/swagger";

export class RowId {
	@ApiProperty()
	id: string;
}

export class UserInfo {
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

	@ApiProperty({ type: [RowId] })
	sentRequests: RowId[]

	@ApiProperty({ type: [RowId] })
	receivedRequests: RowId[]

	@ApiProperty({ type: [RowId] })
	user1: RowId[]

	@ApiProperty({ type: [RowId] })
	user2: RowId[]


}

export class GetUsersResDto {
	@ApiProperty({ type: [UserInfo] })
	data: UserInfo[];
}

export class TotalUsersResDto {
	@ApiProperty()
	total: number
}