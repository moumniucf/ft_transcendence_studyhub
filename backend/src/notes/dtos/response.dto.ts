import { ApiProperty } from "@nestjs/swagger";
import { Prisma } from "../../generated/prisma/client.js";

export class NoteResDto {
  @ApiProperty({ example: "UUID" })
  id: string;

  @ApiProperty({ example: "[]" })
  content: Prisma.JsonValue;

//   @ApiProperty({ example: "UUID" })
//   ownerId: string;

//   @ApiProperty({ example: "UUID" })
//   roomId: string;

  @ApiProperty({ example: "2026-11-01T20:00:00.000Z" })
  updatedAt: Date;
}