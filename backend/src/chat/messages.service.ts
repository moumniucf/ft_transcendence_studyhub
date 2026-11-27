import { PrismaService } from '../prisma/prisma.service.js';
import { Chat, Message } from '../generated/prisma/client.js';
import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './chat.dto.js';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';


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
					every : {
						userId: { in: [userOneId, userTwoId] }
					}
				},
				AND: [
					{ participants: {some: { userId: userOneId } } },
					{ participants: {some: { userId: userTwoId } } }
				],
			},
			select: {
				id: true
			}
			// include: {
			// 	participants: true,
			// },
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
		let roomChat = await this.prisma.chat.create({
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
		let UserChat = await this.prisma.chat.findMany({
			where: {
				participants: {
					some: { userId: userId }
				}
			},
			include: {
				participants: { include : { user: true } },
				lastMessage: true,
				room: true,
			},
			orderBy: {
				createdAt: 'desc'
			}
		});
		return UserChat;
	}

	async validateParticipant(userId: string, chatId: string): Promise<boolean>
	{
		const participant =  await this.prisma.chatParticipant.findUnique({
			where: { userId_chatId: {
				chatId: chatId,
				userId: userId,
			} },
		});
		return (participant !== null);
	}

	async saveMessage(chatId: string, senderId: string, text: string)
	{
		const Message = await this.prisma.message.create({
			data: {
				text: text,
				chatId: chatId,
				senderId: senderId,
			},
			include: {
				chat: true,
				sender: true,
			}
		});

		await this.prisma.chat.update({
			where: { id: chatId},
			data: { lastMessageId: Message.id}
		});

		return Message;
	}

	async getLastMessage(chatId: string): Promise<Message | null> {
		const lastMessage = await this.prisma.chat.findUnique({
			where: { id: chatId },
			include : { lastMessage: true },
		});

		return lastMessage?.lastMessage || null;
	}

	async getChatHistory(chatId: string, limit: number, cursor?: string) {
		
		const chatHistory = await this.prisma.message.findMany({
			where: { chatId },
			orderBy: { createdAt: 'desc' },
			take: limit,
			...(cursor ? {
				cursor: { id: cursor },
				skip: 1,
			} : {}),
			include: {
				sender: true,
			}
		});

		return chatHistory.reverse();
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
