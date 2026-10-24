import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post
} from "@nestjs/common";
import { CategoriesService } from "./categories.service.js";
import { CreateCategoryDto } from "./dto/create-category.dto.js";
import { UpdateCategoryDto } from "./dto/update-category.dto.js";


@Controller("categories")
export class CategoriesController{

    constructor(private readonly categoryService: CategoriesService){

    }

    @Get(":id")
    getCategory(@Param("id", ParseIntPipe) id: number){
        return this.categoryService.getCategoryById(id);
    }

    @Get()
    getCategories(){
        return this.categoryService.getCategories();
    }

    @Post()
    createCategories(@Body() body: CreateCategoryDto){
        return this.categoryService.createCategory(body);
    }

    @Patch(":id")
    updateCategory(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateCategoryDto){
        return this.categoryService.updateCategoryBy(id, body);
    }

    @Delete(":id")
    deleteCategory(@Param("id", ParseIntPipe) id: number){
        return this.categoryService.deleteCategoryBy(id);
    }
}