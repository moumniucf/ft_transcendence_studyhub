// import { PrismaService } from '../prisma/prisma.service.js';
// import { Chat, Message } from '../generated/prisma/client.js';
// import { Injectable } from '@nestjs/common';
// import { CreateChatDto } from './chat.dto.js';
// import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';
// import { ForbiddenException } from '@nestjs/common';

// @Injectable()
// export class MessagesService
// {
// 	constructor (private readonly prisma: PrismaService) { }

// 	async getOrCreateDirectChat(userOneId: string, userTwoId: string)
// 	{

// 		// TODO: Fix race condition in getOrCreateDirectChat.
// 		//
// 		// Concurrent requests may create duplicate DIRECT chats
// 		// between the same two users.
// 		//
// 		// Fix:
// 		// - Add an optional unique directKey field to the Chat model.
// 		// - Generate the key from both user IDs in a consistent sorted order.
// 		// - Use upsert with directKey instead of findFirst + create.
// 		// - Handle unique constraint conflicts during concurrent requests.
// 		// - Reject self-chat (userOneId === userTwoId).

// 		let DirectChat = await this.prisma.chat.findFirst({
// 			where: {
// 				type: 'DIRECT',
// 				participants: {
// 					every : {
// 						userId: { in: [userOneId, userTwoId] }
// 					}
// 				},
// 				AND: [
// 					{ participants: {some: { userId: userOneId } } },
// 					{ participants: {some: { userId: userTwoId } } }
// 				],
// 			},
// 			select: {
// 				id: true
// 			}
// 			// include: {
// 			// 	participants: true,
// 			// },
// 		});
// 		if (!DirectChat)
// 		{
// 			DirectChat = await this.prisma.chat.create({
// 				data: {
// 					type: 'DIRECT',
					
// 					participants: {
// 					create: [
// 						{ userId: userOneId },
// 						{ userId: userTwoId },
// 					],
// 					},
// 				},
// 				include: {
// 					participants: true, 
// 				},
// 			});
// 		}
// 		return DirectChat;

// 	}

// 	async getUserChats(userId: string)
// 	{
// 		let UserChat = await this.prisma.chat.findMany({
// 			where: {
// 				participants: {
// 					some: { userId: userId }
// 				}
// 			},
// 			include: {
// 				participants: { include : { user: true } },
// 				lastMessage: true,
// 				room: true,
// 			},
// 			orderBy: {
// 				createdAt: 'desc'
// 			}
// 		});
// 		return UserChat;
// 	}

// 	async validateParticipant(userId: string, chatId: string): Promise<boolean>
// 	{
// 		const participant =  await this.prisma.chatParticipant.findUnique({
// 			where: { userId_chatId: {
// 				chatId: chatId,
// 				userId: userId,
// 			} },
// 		});
// 		return (participant !== null);
// 	}

// 	async saveMessage(chatId: string, senderId: string, text: string)
// 	{
// 		const Message = await this.prisma.message.create({
// 			data: {
// 				text: text,
// 				chatId: chatId,
// 				senderId: senderId,
// 			},
// 			select: {
// 				sender: {
// 					select: {
// 						id: true,
// 						fullname: true,
// 						username: true,
// 						avatar: true,
// 					}
// 				},
// 				id: true,
// 				text: true,
// 				createdAt: true,
// 				chatId: true,
// 			},
// 		});

// 		// TODO: Use an interactive Prisma transaction ($transaction)
// 		// to make message creation and lastMessageId update atomic.
// 		//
// 		// Problem: If message.create() succeeds but chat.update() fails,
// 		// the message remains stored while lastMessageId is outdated.
// 		//
// 		// Fix:
// 		// - Execute both operations inside the same transaction using tx.
// 		// - Roll back all changes if either operation fails.
// 		// - Return the message only after the transaction succeeds.
// 		// - Emit the Socket event only after a successful commit.

// 		await this.prisma.chat.update({
// 			where: { id: chatId},
// 			data: { lastMessageId: Message.id}
// 		});

// 		return Message;
// 	}

// 	async getLastMessage(chatId: string): Promise<Message | null> {
// 		const lastMessage = await this.prisma.chat.findUnique({
// 			where: { id: chatId },
// 			include : { lastMessage: true },
// 		});

// 		return lastMessage?.lastMessage || null;
// 	}

// 	async getChatHistory(chatId: string, limit: number, cursor?: string) {
		
// 		// TODO: Fix cursor pagination ordering.
// 		//
// 		// Ordering by createdAt alone is not deterministic when
// 		// multiple messages have the same timestamp.
// 		//
// 		// Fix:
// 		// - Order by createdAt DESC and id DESC.
// 		// - Keep the message ID as the pagination cursor.
// 		// - Validate that the cursor belongs to the requested chat.
// 		// - Validate and limit the requested page size.
// 		// - Consider adding a composite index on chatId, createdAt, and id.


// 		const chatHistory = await this.prisma.message.findMany({
// 			where: { chatId },
// 			orderBy: { createdAt: 'desc' },
// 			take: limit,
// 			...(cursor ? {
// 				cursor: { id: cursor },
// 				skip: 1,
// 			} : {}),
// 			select: {
// 				sender: {
// 					select: {
// 						id: true,
// 						fullname: true,
// 						username: true,
// 						avatar: true,
// 					}
// 				},
// 				id: true,
// 				text: true,
// 				createdAt: true,
// 				chatId: true,
// 			},
// 		});

// 		return chatHistory.reverse();
// 	}

// 	async typeOfChat(chatId: string)
// 	{
// 		const chat = await this.prisma.chat.findUnique({
// 				where: { id: chatId,},
// 				select: {
// 					type: true,
// 				}
// 		});
// 		return chat;
// 	}

// 	// async geChatFriend(userOneId: string, userTwoId: string)
// 	// {
// 	// 	const chat = await this.prisma.chat.findFirst({
// 	// 	where: {
// 	// 		type: 'DIRECT',
// 	// 		participants: {
// 	// 		every: {
// 	// 			userId: { in: [userOneId, userTwoId] }
// 	// 		},
// 	// 		},
// 	// 		AND: [
// 	// 		{ participants: { some: { userId: userOneId } } },
// 	// 		{ participants: { some: { userId: userTwoId } } }
// 	// 		]
// 	// 	}
// 	// 	});
// 	// }



// 	// async findByRoom(limit: number, roomId: string, before?: string) {
// 	//     const messages = await this.prisma.chat.findMany({
// 	//         where: { roomId },
// 	//         select: { id: true, senderId: true, text: true, createdAt: true },
// 	//         orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
// 	//         take: limit,
// 	//         ...(before && { cursor: { id: before }, skip: 1 }),
// 	//     });
// 	//     return messages.reverse();
// 	// }

// 	// async getUserRoomIds(userId: string) : Promise<string[]> {
		
// 	//     const roomsId = await this.prisma.chat.
		
// 	//     return [];
// 	// }
// }
