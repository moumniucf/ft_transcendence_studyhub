import { Module } from "@nestjs/common";
import { NotesController } from "./note.controller.js";
import { NotesService } from "./note.service.js";
import { PrismaModule } from "../prisma/prisma.module.js";

@Module({
  controllers: [NotesController],
  providers: [NotesService],
  imports: [PrismaModule]
})

export class NoteModule { }