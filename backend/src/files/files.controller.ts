import { 
    Controller,
    Get,
    Post,
    Delete,
    Body,
    Param,
    ParseUUIDPipe,
    Patch,
    UploadedFile,
    Query,
} from "@nestjs/common";

import { CreateFileDto } from "./dto/create-file.dto.js";
import { UpdateFileDto } from "./dto/update-file.dto.js";
import { FilesService } from "./files.service.js";
import { User } from "../auth/decorator/user.decorator.js";


@Controller('files')
export class FilesController {

    constructor(private readonly filesService: FilesService){
    }

    @Get()
    getFiles(
        @User('id') uploaderId: string  
    ){
        return this.filesService.getFiles(uploaderId);
    }

    @Post()
    createNewFile(
        @Body() body: CreateFileDto,
        @User('id') uploaderId: string
    ){
        return this.filesService.createFile(body, uploaderId);
    }

    @Get('search')
    searchFiles(
        @Query('q') query: string,
        @User('id') UploaderId: string
    ){
        return this.filesService.searchFiles(query, UploaderId);
    }

    @Get(':id')
    getFile(
        @Param('id', ParseUUIDPipe) id : string,
        @User('id') uploaderId: string
    ){
        return this.filesService.getFileBy(id, uploaderId);
    }

    @Patch(':id')
    updateFile(
        @Param('id', ParseUUIDPipe) id : string,
        @Body() body: UpdateFileDto,
        @User('id') uploaderId: string,
    ){
        return this.filesService.updateFileBy(id, uploaderId, body);
    }

    @Delete(':id')
    deleteFile(
        @Param('id', ParseUUIDPipe) id : string,
        @User('id') uploaderId: string,
    ){
        return this.filesService.deleteFileBy(id, uploaderId);
    }
}
