import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class FindPeopleService {
	constructor(private prisma: PrismaService) { }

	getUsers() {
		return this.prisma.user.findMany({
			select: { id: true, username: true },
		});
	}

	async sendRequest(receiverId: string, senderId: string) {
		if (receiverId === senderId)
			throw new BadRequestException("You can't add yourself");
		let result = (await this.prisma.user.findMany({ where: { id: receiverId } })).length;
		if (!result)
			throw new NotFoundException("User not found");
		result = (await this.prisma.friendRequest.findMany({
			where: {
				OR: [
					{ senderId, receiverId },
					{ senderId: receiverId, receiverId: senderId },
				],
			},
		})).length;
		if (result)
			throw new BadRequestException("You can't send same request")
		result = (await this.prisma.friends.findMany({
			where: {
				OR:[
					{user1Id: receiverId, user2Id: senderId},
					{user2Id: receiverId, user1Id: senderId},
				],
			}
		})).length;
		if (result)
			throw new BadRequestException("You are already friends")
		return await this.prisma.friendRequest.create({ data: { senderId, receiverId }, select: { receiver: { select: { username: true } } } });
	}
}
