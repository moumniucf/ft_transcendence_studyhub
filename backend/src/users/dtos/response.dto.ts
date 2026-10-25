import { ApiProperty, PickType } from "@nestjs/swagger";
import { Role } from "../../generated/prisma/enums.js";

export class UserResDto {
  @ApiProperty({ example: "4cfe6748-248c-49d5-817e-7ce3df8f00f7" })
  id: string;

  @ApiProperty({ example: "ahmed rasta" })
  fullname: string;

  @ApiProperty({ example: "rasta2000" })
  username: string;

  @ApiProperty({ example: "rasta@gmail.com" })
  email: string;

  @ApiProperty({ example: "/uploads/avatar.png" })
  avatar: string;

  @ApiProperty({ example: Role.USER })
  role: Role;

  @ApiProperty({ example: "false" })
  isBlocked: boolean;

  @ApiProperty({ example: "date" })
  createdAt: Date;
}
