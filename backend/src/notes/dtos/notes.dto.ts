import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsInt, IsJSON, IsOptional, IsUUID, Max, Min } from "class-validator";
import { Prisma } from "../../generated/prisma/client.js";
import { Type } from "class-transformer";

// export class CreateNoteDto {
//   @ApiProperty({ example: "[]" })
//   @IsJSON()
//   content: Prisma.InputJsonValue;

//   @ApiProperty({ example: "UUID" })
//   @IsUUID()
//   ownerId: string;

//   // @ApiProperty({ example: "UUID" })
//   // @IsUUID()
//   // roomId: string;
// }

export class UpdateNoteDto {
  @ApiProperty({ example: "[]" })
  @IsArray()
  content: Prisma.InputJsonValue;
}

export class EditsPaginationDto {
  @ApiPropertyOptional({ example: "4cfe6748-248c-49d5-817e-7ce3df8f00f7" })
  @IsOptional()
  @IsUUID()
  cursor: string;

  @ApiPropertyOptional({ example: 10, minimum: 1, maximum: 50, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit: number = 10;
}