import { Module } from "@nestjs/common";
import { NotesController } from "./Note.Controller.js";
import { NotesService } from "./note.service.js";
import { PrismaService } from '../prisma/prisma.service.js';


@Module(
    {
        controllers: [NotesController],
        providers: [NotesService, PrismaService],
    }
)
export class NoteModule {}