import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator'


export interface CreateChat {
  friendId?: string;
  text: string;
  roomId?: string;
  chatId: string;
}