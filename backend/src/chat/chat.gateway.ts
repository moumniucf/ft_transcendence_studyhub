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
import { CHAT_EVENTS, UnreadUpdatePayload } from './events.js';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt'
import { UsersService } from '../users/users.service.js'
import { Logger } from '@nestjs/common';
import { JwtPayload } from '../common/types.js';
import { parseCookie } from 'cookie'
import { CreateChatDto } from './chat.dto.js';
import { Role } from '../generated/prisma/enums.js'
import { FriendReqService } from '../friendReq/friendReq.service.js'
import { StatusService } from '../statusUser/status.service.js';
import { CreatRoomService } from '../rooms/rooms.service.js';
import { DashboardService } from '../dashboard/dashboard.service.js';

interface ISocket extends Socket {
	data: {
		userId: string;
		userName?: string;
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
		private readonly statusService: StatusService,
		private readonly creatRoomService: CreatRoomService,
		private readonly logtime: DashboardService,
	) { }

	@WebSocketServer()
	server: Server;

	private readonly logger = new Logger(ChatGateway.name);

	private async authenticateSocket(client: ISocket): Promise<void> {
		const cookieString = client.handshake.headers.cookie ?? "";

		const cookies = parseCookie(cookieString);
		const token = cookies['token'];

		if (!token)
		{
			throw new Error('Missing token');
		}

		const payload = await this.jwtService.verifyAsync<JwtPayload>(
			token,
			{
				secret: this.configService.getOrThrow<string>('JWT_SECRET'),
			}
		);

		const user = await this.usersService.findByIdToAuth(payload.id);

		if (!user || user.isBlocked)
			throw new Error('Unauthorized');

		client.data.userId = payload.id;
		client.data.role = user.role;
		client.data.connectedAt = new Date();
	}

	afterInit(server: Server)
	{


		server.use(async (client, next) => {
			try {

				await this.authenticateSocket(client as ISocket);

				next();
			}
			catch (error) {
				this.logger.warn(
					`Socket ${client.id}: Authentication failed`
				);
				next(new Error('Unauthorized'));
			}
		});
	}

	handleDisconnect(client: ISocket, reason?: string) {
		const customRooms = [...client.rooms].filter((room) => room !== client.id);

		if (this.statusService.activeUsers.has(client.data.userId))
		{
			if (this.statusService.activeUsers.get(client.data.userId)?.size === 1)
			{
				this.statusService.activeUsers.delete(client.data.userId);
				this.server.emit(CHAT_EVENTS.PRESENCE_UPDATE, {
					userId: client.data.userId,
					status: false,
				});
			}
			else
			{
				this.statusService.activeUsers.get(client.data.userId)?.delete(client.id);
			}
		}
	}

	handleStatusUsers(client: ISocket)
	{
		
		if (this.statusService.activeUsers.has(client.data.userId))
		{
			this.statusService.activeUsers.get(client.data.userId)?.add(client.id);
		}
		else
		{
			this.statusService.activeUsers.set(client.data.userId, new Set([client.id]));
			this.server.emit(CHAT_EVENTS.PRESENCE_UPDATE, {
					userId: client.data.userId,
					status: true,
				});
			client.data.connectedAt = new Date();
		}

		client.on('disconnecting', () => {
			const customRooms = [...client.rooms].filter((room) => room !== client.id);

			if (this.statusService.activeUsers.has(client.data.userId))
			{
				if (this.statusService.activeUsers.get(client.data.userId)?.size === 1)
				{
					const leftedAt = new Date();
					this.logtime.calculeHours(client.data.connectedAt, leftedAt, client.data.userId);
					this.statusService.activeUsers.delete(client.data.userId);
					this.server.emit(CHAT_EVENTS.PRESENCE_UPDATE, {
						userId: client.data.userId,
						status: false,
					});
				}
				else
				{
					this.statusService.activeUsers.get(client.data.userId)?.delete(client.id);
				}
			}

		});
	}

	async handleConnection(client: ISocket): Promise<void> {
	
		try {

			const chatIds = await this.creatRoomService.getUserJoinedChatIds(client.data.userId);

			if (!client.connected)
				return ;

			chatIds.forEach((chatId) => {
				client.join(chatId);
			});

			if (!client.connected)
				return ;

			this.handleStatusUsers(client);
		}
		catch (error) {
			this.logger.warn(`Socket ${client.id}: Authentication faild`);
			client.disconnect(true);
		}
	}
	

	@SubscribeMessage(CHAT_EVENTS.PRESENCE_LIST)
	presenceList(@Ack() ack: ( res: {status: string, data: any} ) => void)
	{
		ack({status: "ok", data: Array.from(this.statusService.activeUsers.keys()) });
	}

	@SubscribeMessage(CHAT_EVENTS.ROOM_JOIN)
	async joinRoom(@ConnectedSocket() client: ISocket, @MessageBody() chatId: string)
	{
		// Check If this User Member in roomId in not if yes continue if no 
		// return not have permition
		// team meat not complite this function check

		if (!this.messagesService.validateParticipant(client.data.userId, chatId))
			return {error: "error", message: 'Not have access to this room'};

		if (!client.rooms.has(chatId))
		{
			client.join(chatId);
		}
	}


	@SubscribeMessage(CHAT_EVENTS.ROOM_LEAVE)
	async leaveRoom(@ConnectedSocket() client: ISocket, @MessageBody() chatId: string)
	{
		// Check If this User Member in roomId in not if yes continue if no 
		// return not have permition
		// team meat not complite this function check


		if (client.rooms.has(chatId))
		{
			client.leave(chatId);
		}
	}

	async saveMessage(client: ISocket, createChat :CreateChatDto)
	{

		try {


			if (createChat.text.length > 250)
			{
				return {status: 'error', message: 'message to long'};
			}

			const access = await this.messagesService.validateParticipant(client.data.userId, createChat.chatId);

			if (!access)
			{
				return {status: 'error', message: 'Not Have a Access to This Chat'};
			}

			const userId = client.data.userId;


			if (!userId)
			{
				return {
					status: 'error',
					message: 'Unauthorized',
				};
			}

			const savedMessage = await this.messagesService.saveMessage(
				createChat.chatId,
				userId,
				createChat.text
			);

			return { status: 'sent', savedMessage };
		} catch (error) {
			console.error(error);
			return {status: 'error', message: 'Failed to save message'};
		}
	}

	async handleSendMessageToFriend(client: ISocket, createChat :CreateChatDto)
	{
		if (!createChat.friendId)
			return { status: 'error', data: "error in friend id" };
		if (!await this.friendReqService.countFriends(client.data.userId, createChat.friendId))
		{
			// error not a Friend Can't Chat With You
			return {status: 'error', message: 'not a Friend Can\'t Chat With You'};
		}
		const Message = await this.saveMessage(client, createChat);
		
		if (Message.status !== 'sent')
			return { status: 'error', message: 'Message Not Saved In database'};

		if (this.statusService.activeUsers.has(createChat.friendId))
		{
			
			const socketIds = this.statusService.activeUsers.get(createChat.friendId);

			socketIds?.forEach((socketId) => {
				this.server.to(socketId).emit(CHAT_EVENTS.CHAT_MESSAGE, Message);
			})

			try {
				await this.notifyUnreadUpdate(
					createChat.friendId,
					createChat.chatId,
					'DIRECT'
				);
			} catch (error) {
				this.logger.error("Failed to update unread count", error);
			}
		}
		else
			console.log("User Is Offline Your Message Not Send To"); // delete

		return Message;
	}

	async handleSendMessageToRoom(client: ISocket, createChat :CreateChatDto)
	{
		if (!createChat.chatId)
			return ;
		if (!client.rooms.has(createChat.chatId))
		{
			return ({status: 'error', message: 'Unauthorized: client is not in room'});
		}

		const Message = await this.saveMessage(client, createChat);

		if (Message.status !== 'sent')
    		return {status: 'error', message: 'Message Not Saved In database'};
		
		client.to(createChat.chatId).emit(CHAT_EVENTS.CHAT_MESSAGE, Message);

		try {
			const participants =
				await this.messagesService.getOtherParticipants(
					createChat.chatId,
					client.data.userId
				);

			await Promise.all(
				participants.map(participant =>
					this.notifyUnreadUpdate(
						participant.userId,
						createChat.chatId,
						'ROOM'
					)
				)
			);
		} catch (error) {
			this.logger.error(
				"Failed to update room notifications",
				error
			);
		}

		return Message;
	}

	@SubscribeMessage(CHAT_EVENTS.CHAT_SEND)
	async sendMessage(
	@ConnectedSocket() client: ISocket,
	@MessageBody() data: { msg: string; chatId: string; friendId?: string },
	) {

		const messageData: CreateChatDto = {
			friendId: data.friendId,
			text: data.msg,
			roomId: "",
			chatId: data.chatId,
		}
		const type = await this.messagesService.typeOfChat(data.chatId);

		if (!type)
		{
    		return { status: 'error', message: 'Chat not found' };
		}



		if (type?.type === 'DIRECT')
		{
			return this.handleSendMessageToFriend(client, messageData);
		}
		else
		{
			return this.handleSendMessageToRoom(client, messageData);
		}

	}

	async notifyUnreadUpdate(
		userId: string,
		chatId: string,
		chatType: 'DIRECT' | 'ROOM'
	): Promise<void> {

		const socketIds =
			this.statusService.activeUsers.get(userId);

		if (!socketIds?.size)
			return;

		const unreadCount =
			await this.messagesService.getUnreadCount(
				userId,
				chatId
			);


		const payload: UnreadUpdatePayload = {
			chatId,
			chatType,
			unreadCount,
		};

		for (const socketId of socketIds) {
			this.server.to(socketId).emit(
				CHAT_EVENTS.UNREAD_UPDATE,
				payload
			);
		}
	}

}