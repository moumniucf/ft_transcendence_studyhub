import { ApiProperty } from "@nestjs/swagger"

export class DashboardDto {
	@ApiProperty()
	week: { day: string, hours: number }[]

	@ApiProperty()
	studying: number

	@ApiProperty()
	reminding: number

	@ApiProperty()
	totalHours: number

	@ApiProperty()
	files: number

	@ApiProperty()
	friends: number
	
	@ApiProperty()
	room: number
}