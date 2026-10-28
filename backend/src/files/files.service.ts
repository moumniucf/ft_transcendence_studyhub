import { BadRequestException, Injectable, NotFoundException, Query } from "@nestjs/common";
import { CreateFileDto } from "./dto/create-file.dto.js"
import { UpdateFileDto } from "./dto/update-file.dto.js"
import { PrismaService } from "../prisma/prisma.service.js";
import { type File as PrismaFile, Prisma } from "../generated/prisma/client.js";
import { isString } from "class-validator";


@Injectable()

export class FilesService {
    constructor(
        private readonly prisma: PrismaService,
    ){
    }

    private serializeFile(file: PrismaFile){
        const result = {
            ...file,
            size: file.size === null ? null : Number(file.size)
        }
        return result;
    }

    async getFiles(uploaderId: string){
        const files = await this.prisma.file.findMany({
            where: { uploaderId },
            orderBy:{
                uploadedAt: 'desc'
            }
        })
        return files.map(file => this.serializeFile(file));
    }

    async createFile( dto : CreateFileDto , uploaderId: string){
        try {
            const file = await this.prisma.file.create({
                data : {
                    name: dto.name,
                    extension: dto.extension,
                    uploaderId: uploaderId,
                    size: dto.size === undefined ? undefined : BigInt(dto.size),
                    description: dto.description,
                    categoryId: dto.categoryId,
                }
            })
            return this.serializeFile(file);
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError){
                if (error.code === "P2003")
                    throw new BadRequestException("Invalid category ID")
            }
            throw error;
        }
    }

    async getFileBy(id : string, uploaderId: string){
        const file = await this.prisma.file.findUnique({
            where: { id, uploaderId },
        })
        if (!file)
            throw new NotFoundException()
        return this.serializeFile(file);
    }

    async updateFileBy(id : string, uploaderId: string, dto: UpdateFileDto ){
        if (!dto || Object.values(dto).every(v => v === undefined))
            throw new BadRequestException("Update body cannot be empty")
        try {
            const file = await this.prisma.file.update({
                where: { id, uploaderId },
                data : {
                    name: dto.name,
                    extension: dto.extension,
                    size: dto.size === undefined ? undefined : BigInt(dto.size),
                    description: dto.description,
                    categoryId: dto.categoryId,
                }
            })
            return this.serializeFile(file);
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError){
                if (error.code === "P2025")
                    throw new NotFoundException("File not found");
                if (error.code === "P2003")
                    throw new BadRequestException("Invalid category ID")
            }
            throw error;
        }
    }

    async searchFiles(query: string | undefined, uploaderId: string){
        if (query !== undefined && typeof query !== 'string')
            throw new BadRequestException("Search query must be a string")
        const trimmedQuery = query?.trim();
        if (!trimmedQuery)
            return [];
        if (trimmedQuery.length > 255)
            throw new BadRequestException("Search query is too long")
        const escapedQuery = trimmedQuery
            .replaceAll("\\", "\\\\")
            .replaceAll("%", "\\%")
            .replaceAll("_", "\\_")
        const files = await this.prisma.file.findMany({
            where:{
                uploaderId,
                name:{
                    contains: escapedQuery, 
                    mode: 'insensitive',
                }
            },
            orderBy:{
                uploadedAt: 'desc',
            }
        })
        return files.map(file => this.serializeFile(file))
    }

    async deleteFileBy(id : string, uploaderId: string){
        try {
            const file = await this.prisma.file.delete({
                where: { id, uploaderId },
            });
            return this.serializeFile(file);
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError
                && error.code === "P2025"
            ){
                throw new NotFoundException("File not found");
            }
            throw error;
        }
    }
}