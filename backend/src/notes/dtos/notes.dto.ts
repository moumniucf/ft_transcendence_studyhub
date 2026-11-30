import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsJSON, IsUUID } from "class-validator";
import { Prisma } from "../../generated/prisma/client.js";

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