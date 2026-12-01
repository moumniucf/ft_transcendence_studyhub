import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator'

export class SimpleMessageDto {
    @ApiProperty()
    id: string

    @ApiProperty()
    text: string

    @ApiProperty()
    chatId: string;

    @ApiProperty()
    createdAt: string;

    @ApiProperty()
    senderId: string;
}


export interface CreateChatDto {
  friendId?: string;
  text: string;
  roomId?: string;
  chatId: string;
}
