import { Injectable } from '@nestjs/common';
import { WebSocketGateway, 
    WebSocketServer,
    OnGatewayConnection,
    OnGatewayDisconnect,
    OnGatewayInit ,SubscribeMessage,
    MessageBody, ConnectedSocket } from '@nestjs/websockets'
import { Socket , Server} from 'socket.io'
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma, User  } from '../generated/prisma/client.js';
import { CreateMessageDto } from './create-message.dto.js';


@Injectable()
@WebSocketGateway()
export class Chat implements OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit
{
    constructor(private readonly prisma: PrismaService) {}

    private connectedClients = new Map<string, boolean>();

    @WebSocketServer()
    server!: Server;

    afterInit(server: Server)
    {
        this.server = server;
    }

    handleConnection(client: Socket)
    {
        this.connectedClients.set(client.id, true);
        this.server.emit('status', {
            id: client.id,
            status: true,
        });
    }

    handleDisconnect(client: Socket)
    {
        this.connectedClients.delete(client.id);
        this.server.emit('status', {
            id: client.id,
            status: false,
        });
    }

    @SubscribeMessage('sendMsg')
    async SendMsg(@MessageBody() createMessageDto: CreateMessageDto, @ConnectedSocket() client: Socket)
    {
        const savedMessage = await this.prisma.message.create({ 
            data: {
                sender: createMessageDto.sender,
                content: createMessageDto.content,
            },
        });

        this.server.emit('SendMsg', savedMessage);
    }
}