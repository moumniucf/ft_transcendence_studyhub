import { ApiProperty } from "@nestjs/swagger";

export class GetUsersResDto {
	//@ApiProperty()
	//data: {
	//	id: string,
	//	username: string,
	//	fullname: string,
	//	avatar: string,
	//}[];

	//@ApiProperty()
	//total: number;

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