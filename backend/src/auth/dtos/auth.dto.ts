import { ApiProperty, OmitType, PickType } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsString, Matches, MaxLength, MinLength } from "class-validator";
import { CreateUserDto } from "../../users/dtos/user.dto.js";

export class RegisterDto extends OmitType(CreateUserDto, ["password"] as const) {
  @ApiProperty({example: "123456a"})
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  @Matches(/[a-zA-Z]/, {
    message: "Password must contain a letter.",
  })
  @Matches(/[0-9]/, {
    message: "Password must contain a number.",
  })
  password: string;
}

export class LoginDto extends PickType(CreateUserDto, ["email", "password"] as const) {}