import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateNoteDto } from './dtos/notes.dto.js';
import { Prisma } from '../generated/prisma/client.js';
import { MessageResDto } from '../common/response.dto.js';
import { NoteResDto } from './dtos/response.dto.js';
import { ErrorCode } from '../common/types.js';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) { }

  // async create(createNoteDto: CreateNoteDto): Promise<MessageResDto> {
  //   try {
  //     await this.prisma.note.create({
  //       data: createNoteDto,
  //     });
  //     return { message: "note created successfully" }
  //   } catch (error) {
  //     if (error instanceof Prisma.PrismaClientKnownRequestError) {
  //       if (error.code === "P2025") throw new ConflictException("Note already exists");
  //       if (error.code === "P2025") throw new NotFoundException("User not found");
  //     }

  //     throw error;
  //   }
  // }

  async findByRoomId(roomId: string, userId: string): Promise<NoteResDto> {
    const note = await this.prisma.note.findUnique({
      where: {
        roomId,
        room: {
          members: { some: { userId } }
        }
      },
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

  async update(noteId: string, userId: string, updateNoteDto: UpdateNoteDto) {
    try {
      const { count } = await this.prisma.note.updateMany({
        where: {
          id: noteId,
          room: { ownerId: userId },
        },
        data: updateNoteDto,
      });

      if (count === 0) throw new NotFoundException("note not found");

      return { message: "Note updated successfully" };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025")
        throw new NotFoundException("Note not found");

      throw error;
    }
  }

  async getEditNote(roomId: string, userId: string) {
    const room = await this.prisma.room.findUnique({
      where: { id: roomId },
      select: { ownerId: true },
    });

    if (!room) throw new NotFoundException('Room not found');
    if (room.ownerId !== userId) throw new ForbiddenException('Only the owner can view edit requests');

    const data = await this.prisma.editNote.findMany({
      where: { note: { roomId } },
      orderBy: { createdAt: 'desc' },
    });

    return { data };
  }


  async sendEditNote(noteId: string, userId: string, data: Prisma.InputJsonValue) {
    const note = await this.prisma.note.findFirst({
      where: {
        id: noteId,
        room: {
          members: { some: { userId } },
        },
      },
      select: { id: true },
    });

    if (!note) throw new NotFoundException();

    try {
      await this.prisma.editNote.create({
        data: {
          content: data,
          ownerId: userId,
          noteId: note.id,
        },
      });
      return { message: "Note sent successfully" };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError)
        if (error.code === "P2025") throw new NotFoundException("the Room Note not found");

      throw error;
    }
  }

  async deleteEditNote(editId: string, userId: string) {
    const { count } = await this.prisma.editNote.deleteMany({
      where: {
        id: editId,
        note: { room: { ownerId: userId } },
      },
    });

    if (count === 0) throw new NotFoundException("the edit note not found");

    return { message: "the edit note deleted" };
  }
}