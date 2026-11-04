import {
    IsString,
    IsNotEmpty,
    Min,
    Length,
    IsOptional,
    MinLength,
    ValidateIf,
    IsInt,
    Matches,
} from "class-validator";


export class UpdateFileDto {

    @IsString()
    @IsNotEmpty()
    @Length(1, 255)
    @ValidateIf((_obj, value) => value !== undefined)
    @Matches(/^[^<>:"/\\|?*\x00-\x1F\x7F]+$/, {
        message: 'Filename contains invalid characters'
    })
    name?: string;

    @IsString()
    @MinLength(2)
    @IsOptional()
    description?: string;

    @IsInt()
    @Min(1)
    @IsOptional()
    categoryId?: number | null
}
