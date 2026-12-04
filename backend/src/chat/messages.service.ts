import { PrismaService } from '../prisma/prisma.service.js';
import { Chat, ChatParticipant, ChatType, Message } from '../generated/prisma/client.js';
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateChatDto } from './chat.dto.js';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';
import { ForbiddenException } from '@nestjs/common';
import { not } from 'rxjs/internal/util/not';

@Injectable()
export class MessagesService
{
	constructor (private readonly prisma: PrismaService) { }

	async getOrCreateDirectChat(userOneId: string, userTwoId: string)
	{

		// TODO: Fix race condition in getOrCreateDirectChat.
		//
		// Concurrent requests may create duplicate DIRECT chats
		// between the same two users.
		//
		// Fix:
		// - Add an optional unique directKey field to the Chat model.
		// - Generate the key from both user IDs in a consistent sorted order.
		// - Use upsert with directKey instead of findFirst + create.
		// - Handle unique constraint conflicts during concurrent requests.
		// - Reject self-chat (userOneId === userTwoId).

		let directChat = await this.prisma.chat.findFirst({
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
		});

		if (directChat)
        	return directChat;

		return this.prisma.chat.create({
			data: {
				type: 'DIRECT',
				participants: {
					create: [
						{ userId: userOneId },
						{ userId: userTwoId }
					]
				}
			},

			select: {
				id: true
			}
		});
	}

	async getLastMessagesUsers(
		currentUserId: string,
		friendsIds: string[]
	) {
		const chats = await this.prisma.chat.findMany({
			where: {
				type: 'DIRECT',
				AND: [
					{
						participants: {
							some: {
								userId: currentUserId
							}
						}
					},
					{
						participants: {
							some: {
								userId: {
									in: friendsIds
								}
							}
						}
					}
				]
			},
			select: {
				id: true,
				lastMessage: true,
				participants: {
					select: {
						userId: true,
						lastReadAt: true,
						joinedAt: true,
					}
				}
			}
		});

		const conversations = [];

		for (const chat of chats) {
			const currentParticipant = chat.participants.find(
				participant => participant.userId === currentUserId
			);

			const friendParticipant = chat.participants.find(
				participant =>
					participant.userId !== currentUserId &&
					friendsIds.includes(participant.userId)
			);

			if (!currentParticipant || !friendParticipant)
				continue;

			const readFrom =
				currentParticipant.lastReadAt ??
				currentParticipant.joinedAt;

			const unreadCount = await this.prisma.message.count({
				where: {
					chatId: chat.id,
					senderId: { not: currentUserId },
					createdAt: { gt: readFrom },
				}
			});

			conversations.push({
				chatId: chat.id,
				friendId: friendParticipant.userId,
				lastMessage: chat.lastMessage,
				unreadCount,
			});
		}

		return conversations;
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
			select: {
				sender: {
					select: {
						id: true,
						fullname: true,
						username: true,
						avatar: true,
					}
				},
				id: true,
				text: true,
				createdAt: true,
				chatId: true,
			},
		});

		// TODO: Use an interactive Prisma transaction ($transaction)
		// to make message creation and lastMessageId update atomic.
		//
		// Problem: If message.create() succeeds but chat.update() fails,
		// the message remains stored while lastMessageId is outdated.
		//
		// Fix:
		// - Execute both operations inside the same transaction using tx.
		// - Roll back all changes if either operation fails.
		// - Return the message only after the transaction succeeds.
		// - Emit the Socket event only after a successful commit.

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
		
		// TODO: Fix cursor pagination ordering.
		//
		// Ordering by createdAt alone is not deterministic when
		// multiple messages have the same timestamp.
		//
		// Fix:
		// - Order by createdAt DESC and id DESC.
		// - Keep the message ID as the pagination cursor.
		// - Validate that the cursor belongs to the requested chat.
		// - Validate and limit the requested page size.
		// - Consider adding a composite index on chatId, createdAt, and id.


		const chatHistory = await this.prisma.message.findMany({
			where: { chatId },
			orderBy: { createdAt: 'desc' },
			take: limit,
			...(cursor ? {
				cursor: { id: cursor },
				skip: 1,
			} : {}),
			select: {
				sender: {
					select: {
						id: true,
						fullname: true,
						username: true,
						avatar: true,
					}
				},
				id: true,
				text: true,
				createdAt: true,
				chatId: true,
			},
		});

		return chatHistory.reverse();
	}

	async typeOfChat(chatId: string)
	{
		const chat = await this.prisma.chat.findUnique({
				where: { id: chatId,},
				select: {
					type: true,
				}
		});
		return chat;
	}

	private async countUnreadMessages(
		userId: string,
		chatId: string,
		readFrom: Date
	): Promise<number>
	{
		return this.prisma.message.count({
			where: {
				chatId,
				senderId: {
					not: userId,
				},
				createdAt: {
					gt: readFrom,
				},
			},
		});
	}

	async getUnreadCount(userId: string, chatId: string): Promise<number>
	{
		const dataMessages = await this.prisma.chatParticipant.findUnique({
			where: { userId_chatId: {
				chatId: chatId,
				userId: userId,
			} },
			select: {
				lastReadAt: true,
				joinedAt: true,
				chat: {
					select: {
						type: true,
					}
				}
			},
		});

		if (!dataMessages)
    		throw new ForbiddenException("Not a chat participant");

		const readFrom = dataMessages.lastReadAt ?? dataMessages.joinedAt;

		return this.countUnreadMessages(userId, chatId, readFrom);

	}

	async getAllUnreadCounts(userId: string)
	{
		const participants = await this.prisma.chatParticipant.findMany({
			where: { userId,
				chat: {
					type: 'DIRECT',
					participants: {
						some: {
							userId: { not: userId},
							user: {
								OR: [
									{ user1: {some: { user2Id: userId } } },
									{ user2: { some: { user1Id: userId } } },
								]
							}
						}
					}
				}
			},
			select: {
				chatId: true,
				lastReadAt: true,
				joinedAt: true,
				chat: {
					select: {
						type: true,
					}
				}
			},
		});

		return Promise.all(
			participants.map(async participant => {

				const readFrom =
					participant.lastReadAt ?? participant.joinedAt;

				return {
					chatId: participant.chatId,
					chatType: participant.chat.type,
					unreadCount: await this.countUnreadMessages(
						userId,
						participant.chatId,
						readFrom
					)
				};
			})
		);
	}


	async markAsRead(
		userId: string,
		chatId: string,
		messageId: string
	): Promise<{type: ChatType}> {
		const participant = await this.prisma.chatParticipant.findUnique({
			where: {
				userId_chatId: {
					userId,
					chatId,
				},
			},
			select: {
				chat: {
					select: {
						type: true,
					},
				},
			},
		});

		if (!participant)
			throw new ForbiddenException("Not a chat participant");

		const message = await this.prisma.message.findUnique({
			where: {
				id: messageId,
				chatId,
			},
			select: {
				createdAt: true,
			},
		});

		if (!message)
			throw new NotFoundException("Message not found");

		await this.prisma.chatParticipant.updateMany({
			where: {
				userId,
				chatId,
				OR: [
					{ lastReadAt: null },
					{
						lastReadAt: {
							lt: message.createdAt,
						},
					},
				],
			},
			data: {
				lastReadAt: message.createdAt,
			},
		});
		return participant.chat;
	}

	async getOtherParticipants(
		chatId: string,
		senderId: string
	) {
		return this.prisma.chatParticipant.findMany({
			where: {
				chatId,
				userId: {
					not: senderId,
				},
			},
			select: {
				userId: true,
			},
		});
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