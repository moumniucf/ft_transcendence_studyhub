import { IsString , IsNotEmpty, IsOptional , Length, IsIn} from "class-validator";


export const CATEGORIES = [
  "Computer Science",
  "Mathematics",
  "Chemistry",
  "Physics",
  "Philosophy",
  "Economics",
  "Biology",
  "History",
  "Literature",
  "Other",
] as const;

export class UpdateRoomDto{
    @IsString()
    @IsOptional()
    @Length(3, 20)
    name ?: string;

    @IsString()
    @IsOptional()
    @IsIn(CATEGORIES, {
    message: `Category must be one of: ${CATEGORIES.join(", ")}`,})
    category ?: string;

    @IsString()
    @IsOptional()
    @Length(6, 700)
    description ?: string;
}

export class CreatRoomDto{
    @IsString()
    @IsNotEmpty()
    @Length(3, 20)
    // @RegExp(\[a-z]\n)
    name: string;

    @IsString()
    @IsNotEmpty()
    @IsIn(CATEGORIES, {
    message: `Category must be one of: ${CATEGORIES.join(", ")}`,})
    category: string;

    @IsString()
    @IsOptional()
    // @Length(6, 100)/
    description ?: string;
}