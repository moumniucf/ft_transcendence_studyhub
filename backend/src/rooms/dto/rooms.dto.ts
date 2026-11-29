import { IsString , IsNotEmpty, IsOptional , Length} from "class-validator";

export class CreatRoomDto{
    @IsString()
    @IsNotEmpty()
    @Length(3, 20)
    name: string;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsString()
    @IsOptional()
    @Length(6, 70)
    description ?: string;
}