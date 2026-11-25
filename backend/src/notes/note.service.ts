import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateNoteDto, UpdateNoteDto } from './dtos/notes.dto.js';
import { Prisma } from '../generated/prisma/client.js';
import { MessageResDto } from '../common/response.dto.js';
import { NoteResDto } from './dtos/response.dto.js';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createNoteDto: CreateNoteDto): Promise<MessageResDto> {
    try {
      await this.prisma.note.create({
        data: createNoteDto,
      });
      return { message: "note created successfully" }
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2025") throw new ConflictException("Note already exists");
        if (error.code === "P2025") throw new NotFoundException("User not found");
      }

      throw error;
    }
  }

  async findById(id: string): Promise<NoteResDto> {
    // check if id of auth user have permition to read
    const note = await this.prisma.note.findUnique({
      where: { id },
      select: {
        id: true,
        content: true,
        updatedAt: true
      }
    });

    if (!note)
      throw new NotFoundException("Note not found");

    return note;
  }

  async update(id: string, updateNoteDto: UpdateNoteDto) {
    // check if id of auth user have permition to update
    try {
      await this.prisma.note.update({
        where: { id },
        data: updateNoteDto,
      })

      return { message: "Note Updated" };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025")
        throw new NotFoundException("Note not found");

      throw error;
    }
  }
}