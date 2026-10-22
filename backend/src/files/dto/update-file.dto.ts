import {
    IsString,
    IsNotEmpty,
    Min,
    Length,
    IsOptional,
    MinLength,
    ValidateIf,
    IsInt,
    Max,
} from "class-validator";


export class UpdateFileDto {

    @IsString()
    @IsNotEmpty()
    @Length(1, 255)
    @ValidateIf((_, value) => value !== undefined)
    name?: string;
    
    @IsString()
    @IsNotEmpty()
    @Length(1, 16)
    @ValidateIf((_, value) => value !== undefined)
    extension?: string;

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
