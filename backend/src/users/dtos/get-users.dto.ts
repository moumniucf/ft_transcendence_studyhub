import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { SimpleMessageDto } from "../../chat/chat.dto.js";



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

	@ApiProperty()
	status: boolean

	@ApiPropertyOptional({type: SimpleMessageDto})
	lastMessage?: SimpleMessageDto
}

export class TotalUsersResDto {
	@ApiProperty()
	total: number
}