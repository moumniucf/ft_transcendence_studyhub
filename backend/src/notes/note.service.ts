import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateNoteDto, UpdateNoteDto } from './dtos/notes.dto.js';
import { Prisma } from '../generated/prisma/client.js';
import { MessageResDto } from '../common/response.dto.js';
import { NoteResDto } from './dtos/response.dto.js';
import { ErrorCode } from '../common/types.js';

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

  async getEditNote(roomId: string, userId: string) {
    //! check user is owner 
    const data = await this.prisma.editNote.findMany({
      where: { roomId },
    });
    return { data };
  }


  async sendEditNote(roomId: string, userId: string, data: Prisma.InputJsonValue) {
    //! Check if the user is the owner of the room, and if so, reject the request
    await this.prisma.editNote.create({
      data: {
        userId,
        content: data,
        roomId
      }
    });
    return { message: "Note sent successfully" };
  }

  async deleteEditNote(userId: string, id: string) {
    const res = await this.prisma.editNote.count({ where: { id } })
    if (!res) throw new NotFoundException({ code: ErrorCode.NOT_FOUND, message: "edit note not found" });
    
    //! Check if the user is the member of the room, and if so, reject the request
    await this.prisma.editNote.delete({ where: { id } })
    return { message: "edit note deleted" };
  }
} 