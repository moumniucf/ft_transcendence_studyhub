import {
    IsString,
    IsNotEmpty,
    Min,
    Length,
    MinLength,
    IsOptional,
    IsInt,
    Max,
    ValidateIf

} from "class-validator";

export class CreateFileDto {

    @IsString()
    @IsNotEmpty()
    @Length(1, 255)
    name: string;
    
    @IsString()
    @IsNotEmpty()
    @Length(1, 16)
    extension: string;

    @IsInt()
    @Min(0)
    @Max(Number.MAX_SAFE_INTEGER)
    @ValidateIf((_, value) => value !== undefined)
    size?: number;

    @IsString()
    @MinLength(2)
    @IsOptional()
    description?: string;

    @IsInt()
    @Min(1)
    @IsOptional()
    categoryId?: number | null
}
