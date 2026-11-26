import { PrismaService } from '../prisma/prisma.service.js';
import { Chat } from '../generated/prisma/client.js';
import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './chat.dto.js';


@Injectable()
export class MessagesService
{
	constructor (private readonly prisma: PrismaService) { }

	async getOrCreateDirectChat(userOneId: string, userTwoId: string)
	{
		let DirectChat = await this.prisma.chat.findFirst({
			where: {
				type: 'DIRECT',
				participants: {
					every: {
						userId: { in: [userOneId, userTwoId]},
					},
				},
			},
			include: {
				participants: true,
			},
		});
		if (!DirectChat)
		{
			DirectChat = await this.prisma.chat.create({
				data: {
					type: 'DIRECT',
					
					participants: {
					create: [
						{ userId: userOneId },
						{ userId: userTwoId },
					],
					},
				},
				include: {
					participants: true, 
				},
			});
		}
		return DirectChat;

	}

	async createRoomChat(roomId: string) {
		let roomChat = this.prisma.chat.create({
			data: {
				type: 'ROOM',
				roomId: roomId,
			},
			include: {
				room: true,
			}
		});

		return roomChat;
	}

	async getUserChats(userId: string)
	{
		let UserChat = this.prisma.chat
	}

	async validateParticipant(userId: string, chatId: string): Promise<boolean>
	{
		const participant =  this.prisma.chatParticipant.findMany({
			where: {
				chatId: chatId,
				userId: userId,
			},
		});
		return (participant !== null);
	}

	async saveMessage(chatId: string, senderId: string, text: string)
	{
		const Message = this.prisma.message.create({
			data: {
				text: text,
				chatId: chatId,
				senderId: senderId,
			},
			include: {
				chat: true,
				user: true,
			}
		});

		return Message;
	}

	async getChatHistory(chatId: string, limit: number, cursor?: number) {

	}


	// async geChatFriend(userOneId: string, userTwoId: string)
	// {
	// 	const chat = await this.prisma.chat.findFirst({
	// 	where: {
	// 		type: 'DIRECT',
	// 		participants: {
	// 		every: {
	// 			userId: { in: [userOneId, userTwoId] }
	// 		},
	// 		},
	// 		AND: [
	// 		{ participants: { some: { userId: userOneId } } },
	// 		{ participants: { some: { userId: userTwoId } } }
	// 		]
	// 	}
	// 	});
	// }



	// async findByRoom(limit: number, roomId: string, before?: string) {
	//     const messages = await this.prisma.chat.findMany({
	//         where: { roomId },
	//         select: { id: true, senderId: true, text: true, createdAt: true },
	//         orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
	//         take: limit,
	//         ...(before && { cursor: { id: before }, skip: 1 }),
	//     });
	//     return messages.reverse();
	// }

	// async getUserRoomIds(userId: string) : Promise<string[]> {
		
	//     const roomsId = await this.prisma.chat.
		
	//     return [];
	// }
}
