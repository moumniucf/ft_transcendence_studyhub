import { ConnectedSocket,
	MessageBody,
	SubscribeMessage,
	WebSocketGateway,
	WebSocketServer,
	Ack, 
	OnGatewayInit, 
	OnGatewayConnection, 
	OnGatewayDisconnect,
	} from '@nestjs/websockets';
import { Socket, Server } from 'socket.io';
import { MessagesService } from './messages.service.js'
import { CHAT_EVENTS } from './events.js';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt'
import { UsersService } from '../users/users.service.js'
import { Logger } from '@nestjs/common';
import { JwtPayload } from '../common/types.js';
import { parseCookie } from 'cookie'
import { CreateChatDto } from './chat.dto.js';
import { Role } from '../generated/prisma/enums.js'
import { FriendReqService } from '../friendReq/friendReq.service.js'


interface ISocket extends Socket {
	data: {
		userId: string;
		userNmae?: string;
		connectedAt: Date;
		currentChatId?: string;
		role: Role;
	};
}


@WebSocketGateway({
	cors: {
		origin: true,
		credentials: true,
	},
	transports: ['polling', 'websocket'],
})
export class ChatGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{

	constructor(
		private readonly messagesService: MessagesService,
		private readonly jwtService: JwtService,
		private readonly usersService: UsersService,
		private readonly configService: ConfigService,
		private readonly friendReqService: FriendReqService,
	) { }

	@WebSocketServer()
	server: Server;
	private activeUsers = new Map<string, Set<string>>();

	private readonly logger = new Logger(ChatGateway.name);

	afterInit(server: Server)
	{

	}

	handleDisconnect(client: ISocket, reason?: string) {
		console.log(reason);
	}

	handleStatusUsers(client: ISocket)
	{
		if (this.activeUsers.has(client.data.userId))
		{
			this.activeUsers.get(client.data.userId)?.add(client.id);
		}
		else
		{
			this.activeUsers.set(client.data.userId, new Set([client.id]));
			this.server.emit(CHAT_EVENTS.PRESENCE_UPDATE, {
					userId: client.data.userId,
					status: 'online',
				});
		}

		console.log(`Connected: ${client.id}`);

		client.on('disconnecting', () => {
			const customRooms = [...client.rooms].filter((room) => room !== client.id);

			if (this.activeUsers.has(client.data.userId))
			{
				if (this.activeUsers.get(client.data.userId)?.size === 1)
				{
					this.activeUsers.delete(client.data.userId);
					this.server.emit(CHAT_EVENTS.PRESENCE_UPDATE, {
						userId: client.data.userId,
						status: 'offline',
					});
				}
				else
				{
					this.activeUsers.get(client.data.userId)?.delete(client.id);
				}
			}

		});
	}

	async handleConnection(client: ISocket): Promise<void> {
	
		try {

			const cookieString = client.handshake.headers.cookie ?? "";

			const cookies = parseCookie (cookieString);
			const token = cookies['token'];

			if (!token)
			{
				this.logger.warn(`Socket ${client.id} rejected: Missing token`);
				client.disconnect(true);
				return;
			}

			const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
				secret: this.configService.getOrThrow<string>('JWT_SECRET'),
			});

			const user = await this.usersService.findByIdToAuth(payload.id);
			if (!user || user.isBlocked)
			{
				this.logger.warn(`Socket ${client.id} rejected: User invalid or blocked`);
				client.disconnect(true);
				return;
			}

			client.data.userId = payload.id;
			client.data.role = user.role;
	
			console.log("this id of client", client.data.userId);

			// const userRoomIds = await this.messagesService.getUserRoomIds(payload.id);

			this.handleStatusUsers(client);
		}
		catch (error) {
			// error
		}
	}
	

	@SubscribeMessage(CHAT_EVENTS.PRESENCE_LIST)
	presenceList(@Ack() ack: ( res: {status: string, data: any} ) => void)
	{
		ack({status: "ok", data: Array.from(this.activeUsers.keys()) });
	}

	@SubscribeMessage(CHAT_EVENTS.ROOM_JOIN)
	async joinRoom(@ConnectedSocket() client: ISocket, @MessageBody() roomId: string)
	{
		// if (client.data.userId in this roomId)
			// .............


		if (!client.rooms.has(roomId))
		{
			const roomChat = await this.messagesService.createRoomChat(roomId);
			client.join(roomId);
		}
	}

	async saveMessage(client: ISocket, createChat :CreateChatDto)
	{
		try {
			const savedMessage = await this.messagesService.saveMessage(
				createChat.chatId,
				client.data.userId,
				createChat.text
			);

			if (createChat.roomId)
				client.to(createChat.roomId).emit(CHAT_EVENTS.CHAT_MESSAGE, savedMessage);
			else
			{
				if (createChat.friendId)
				{
					if (this.activeUsers.has(createChat.friendId))
					{
						const socketIds = this.activeUsers.get(createChat.friendId);

						socketIds?.forEach((socketId) => {
							this.server.to(socketId).emit(CHAT_EVENTS.CHAT_SEND, createChat.text);
						})
					}
					else
						console.log("User Is Offline Your Message Not Send To"); // delete
				}
				
			}

			return { status: 'sent', data: savedMessage };
		} catch (error) {
			console.error(error);
			return {status: 'error', message: 'Failed to save message'};
		}
	}

	handleSendMessageToFriend(client: ISocket, createChat :CreateChatDto)
	{
		if (!createChat.friendId)
			return ;
		if (!this.friendReqService.countFriends(client.data.userId, createChat.friendId))
		{
			// error not a Friend Can't Chat With You
			return ;
		}
		return this.saveMessage(client, createChat);
	}

	handleSendMessageToRoom(client: ISocket, createChat :CreateChatDto)
	{
		if (!createChat.roomId)
			return ;
		if (!client.rooms.has(createChat.roomId))
		{
			return ({status: 'error', message: 'Unauthorized: client is not in room'});
		}

		return this.saveMessage(client, createChat);
	}

	@SubscribeMessage(CHAT_EVENTS.CHAT_SEND)
	async sendMessage(
	@ConnectedSocket() client: ISocket,
	@MessageBody() data: { msg: string; roomId: (string | null), userId: (string | null) },
	@Ack() ack: (res: { status: string; data?: any; message?: string }) => void,
	) {
		
	}


	// @SubscribeMessage(CHAT_EVENTS.CHAT_HISTORY)
	// async handleChatHistory(@ConnectedSocket() client: Socket,
	// @MessageBody() roomId: string,
	// @Ack() ack: (res: { status: string; data?: any; message?: string }) => void)
	// {
	// 	if (!client.rooms.has(roomId)) {
	// 		ack({status: 'error', message: 'Unauthorized: client is not in room'});
	// 		return;
	// 	}
	// 	try {
	// 		const ChatHistory = await this.messagesService.findByRoom(roomId);

	// 		ack({ status: 'sent', data: ChatHistory });
	// 	} catch (error) {
	// 		console.error(error);
	// 		ack({status: 'error', message: 'Failed to save message'});
	// 	}
	// }



}