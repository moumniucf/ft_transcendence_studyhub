import { IsString, IsNotEmpty } from 'class-validator'



export interface CreateChatDto {
  senderId: string;
  friendId?: string;
  text: string;
  roomId?: string;
  chatId: string;
}
