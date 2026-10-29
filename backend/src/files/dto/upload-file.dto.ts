import { Type } from "class-transformer";
import {
    IsString,
    Min,
    MinLength,
    IsOptional,
    IsInt

} from "class-validator";

export class UploadFileDto {

    @IsString()
    @MinLength(2)
    @IsOptional()
    description?: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    categoryId?: number
}
