import { Transform } from "class-transformer";
import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class UpdatePassDto {
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  currentPass: string;

  @IsString()
  @MinLength(6)
  @MaxLength(72)
  newPass: string;
}