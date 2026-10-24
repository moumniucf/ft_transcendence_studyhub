import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { CreateCategoryDto } from "./dto/create-category.dto.js";
import { Prisma } from "../generated/prisma/client.js";
import { UpdateCategoryDto } from "./dto/update-category.dto.js";


@Injectable()
export class CategoriesService {
    constructor(
        private readonly prisma: PrismaService
    ){}

    async createCategory(dto: CreateCategoryDto) {
        try {
            const newCategory = await this.prisma.category.create({
                data: {
                    name: dto.name.toLowerCase()
                }
            })
            return newCategory;
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError
                && error.code === "P2002"
            ){
                throw new ConflictException("Category name already exists");
            }
            throw error;
        }
    }

    getCategories(){
        const categories = this.prisma.category.findMany({
            orderBy: {
                name: 'asc'
            }
        })
        return categories
    }

    async getCategoryById(id: number){
        const category = await this.prisma.category.findUnique({
            where : { id },
        })
        if (!category)
            throw new NotFoundException("Category not found")
        return category
    }

    async updateCategoryBy(id: number, dto: UpdateCategoryDto){
        if (!dto || Object.values(dto).every(v => v === undefined))
            throw new BadRequestException("Update body cannot be empty")

        try {
            const category = await this.prisma.category.update({
                where: { id },
                data: {
                    name: dto.name?.toLowerCase()
                }
            
            })
            return category;
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2025"
            ){
                throw new NotFoundException("Category not found");
            }
            else if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2002"
            ){
                throw new ConflictException("Category name already exists");
            }
            throw error;
        }
    }

    async deleteCategoryBy(id: number){
        try {
            const category = await this.prisma.category.delete({
                where: { id }
            });
            return category;
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2025"
            ){
                throw new NotFoundException("Category not found");
            }
            else if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2003"
            ){
                throw new ConflictException;
            }
            throw error;
        }
    }
}
