import { ApiProperty } from "@nestjs/swagger"

export class DashboardDto {
	@ApiProperty()
	week: {day: string, hours: number}[]

	@ApiProperty()
	studing: number

	@ApiProperty()
	reminding: number
}