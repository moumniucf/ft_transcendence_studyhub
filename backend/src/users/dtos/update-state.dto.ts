import { IsBoolean } from "class-validator";

export class UpdateStateDto {
  @IsBoolean()
  isBlocked: boolean
}