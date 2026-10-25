import { ApiProperty, ApiPropertyOptional, OmitType, PartialType, PickType } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  IsEnum,
  Matches
} from "class-validator";
import { Role } from "../../generated/prisma/enums.js";

export class CreateUserDto {
  @ApiProperty({ example: "ahmed rasta" })
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  fullname: string;

  @ApiProperty({ example: "rasta2000" })
  @Transform(({ value }) => (typeof value === "string" ? value.trim().toLowerCase() : value))
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  username: string;

  @ApiProperty({ example: "rasta@gmail.com" })
  @Transform(({ value }) => (typeof value === "string" ? value.trim().toLowerCase() : value))
  @IsEmail()
  @MaxLength(254)
  email: string;

  @ApiProperty({ example: "123456a" })
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  password: string;
}

export class UpdateUserDto extends PartialType(OmitType(CreateUserDto, ["password"] as const)) {
  @ApiPropertyOptional({ example: "i am new here" })
  @IsString()
  @IsOptional()
  @MinLength(1)
  @MaxLength(254)
  bio: string;
}

export class UpdateStateDto {
  @ApiProperty({ example: "false" })
  @IsBoolean()
  isBlocked: boolean;
}

export class UpdateRoleDto {
  @ApiProperty({ example: Role.USER })
  @IsEnum(Role)
  role: Role;
}

export class UpdatePasswordDto extends PickType(CreateUserDto, ["password"] as const) {
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  @Matches(/[a-zA-Z]/, {
    message: "Password must contain a letter.",
  })
  @Matches(/[0-9]/, {
    message: "Password must contain a number.",
  })
  newPasword: string;
}
