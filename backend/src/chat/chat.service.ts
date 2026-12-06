import { PrismaService } from '../prisma/prisma.service.js';
import { ChatType, Message } from '../generated/prisma/client.js';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ForbiddenException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaClient } from '@prisma/client/extension';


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

		const MAX_RETRIES = 5;
		let retries = 0;

		while (retries < MAX_RETRIES)
		{
			try {
				return this.prisma.$transaction(async (transaction) => {
					
					const Message = await transaction.message.create({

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
						}
					});
					

					await transaction.chat.update({
						where: { id: chatId},
						data: { lastMessageId: Message.id}
					});

					return Message;

				},
				{
					isolationLevel: Prisma.TransactionIsolationLevel.Serializable
				});
			}
			catch(error) {
				
				if (error instanceof Prisma.PrismaClientKnownRequestError &&
    				error.code === "P2034" ) {
					retries++;
					continue;
				}
				throw error;
			}
		}
		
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
		const participants =
        await this.prisma.chatParticipant.findMany({
            where: {
                userId,
                chat: {
                    OR: [
                        {
                            type: 'DIRECT',
                            participants: {
                                some: {
                                    userId: { not: userId },
                                    user: {
                                        OR: [
                                            {
                                                user1: {
                                                    some: {
                                                        user2Id: userId
                                                    }
                                                }
                                            },
                                            {
                                                user2: {
                                                    some: {
                                                        user1Id: userId
                                                    }
                                                }
                                            }
                                        ]
                                    }
                                }
                            }
                        },
                        {
                            type: 'ROOM'
                        }
                    ]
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
            }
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

	
}