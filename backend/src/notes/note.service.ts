import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateNoteDto } from './dtos/notes.dto.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createNoteDto: CreateNoteDto) {
    try {
      return await this.prisma.note.create({
        data: createNoteDto,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2025") throw new ConflictException("Note already exists");
        if (error.code === "P2025") throw new NotFoundException("User not found");
      }

      throw error;
    }
  }

  //   async findAll() {
  //     return await this.prisma.note.findMany({
  //       orderBy: { createdAt: 'desc' },
  //     });
  //   }

  //   async findOne(id: number) {
  //     const note = await this.prisma.note.findUnique({
  //       where: { id },
  //     });

  //     if (!note) {
  //       throw new NotFoundException(`Note with ID ${id} not found`);
  //     }

  //     return note;
  //   }

  //   async update(id: number, updateNoteDto: UpdateNoteDto) {
  //     await this.findOne(id);

  //     return await this.prisma.note.update({
  //       where: { id },
  //       data: updateNoteDto,
  //     });
  //   }

  //   async remove(id: number) {
  //     await this.findOne(id);

  //     await this.prisma.note.delete({
  //       where: { id },
  //     });

  //     return { message: `Note ${id} deleted successfully` };
  //   }
}