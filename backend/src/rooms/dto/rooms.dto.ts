import { IsString , IsNotEmpty, IsOptional } from "class-validator";

export class CreatRoomDto{
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsString()
    @IsOptional()
    description ?: string;
}