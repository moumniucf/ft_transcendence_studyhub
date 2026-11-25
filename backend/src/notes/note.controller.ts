import { Controller, Get, Post, Body, Patch, Param, ParseUUIDPipe } from '@nestjs/common';
import { NotesService } from './note.service.js';
import { CreateNoteDto, UpdateNoteDto } from './dtos/notes.dto.js';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MessageResDto } from '../common/response.dto.js';
import { NoteResDto } from './dtos/response.dto.js';


@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post()
  @ApiOperation({ summary: "Create note" })
  @ApiResponse({ type: MessageResDto })
  create(@Body() createNoteDto: CreateNoteDto) {
    return this.notesService.create(createNoteDto);
  }

  @Get(':id')
  @ApiOperation({ summary: "Get note by id" })
  @ApiResponse({ type: NoteResDto })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.notesService.findById(id);
  }
  
  @Patch(':id')
  @ApiOperation({ summary: "Update note" })
  @ApiResponse({ type: MessageResDto })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateNoteDto: UpdateNoteDto) {
    return this.notesService.update(id, updateNoteDto);
  }
}