import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { Actions } from "../generated/prisma/enums.js";

@Injectable()
export class FriendReqService {
	constructor(private prisma: PrismaService) { }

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
				OR: [
					{ user1Id: receiverId, user2Id: senderId },
					{ user2Id: receiverId, user1Id: senderId },
				],
			}
		})).length;
		if (result)
			throw new BadRequestException("You are already friends")
		await this.prisma.friendRequest.create({ data: { senderId, receiverId } });
		return { message: "send request succesfully" };
	}

	async getFriendRequest(id: string, page: number) {
		const where = {
			OR: [
				{ senderId: id },
				{ receiverId: id }
			]
		};
		const n = 12;
		//return await this.prisma.$transaction([
		//	this.prisma.friendRequest.findMany({
		//		where,
		//		select: {
		//			id: true,
		//			sender: { select: { id: true, username: true } },
		//			receiver: { select: { id: true, username: true } }
		//		},
		//		skip: n * (page - 1),
		//		take: n,
		//		orderBy: { receiver: { username: "desc" } }
		//	}),
		//	this.prisma.friendRequest.count({ where })
		//])
		const requests = await this.prisma.friendRequest.findMany({
			where: {
				OR: [
					{ senderId: id },
					{ receiverId: id }
				]
			},
			select: {
				id: true,
				sender: { select: { id: true, username: true } },
				receiver: { select: { id: true, username: true } }
			},
			skip: n * (page - 1),
			take: n,
			orderBy: { receiver: { username: "desc" } }
		});
		return requests;
	}

	async numberfriendReqs(id: string) {
		return await this.prisma.friendRequest.count({
			where: {
				OR: [
					{ senderId: id },
					{ receiverId: id }
				]
			}
		});
	}

	async acceptFriend(id: string, currentID: string) {
		const r = await this.prisma.friendRequest.findUnique({ where: { id } });
		if (!r)
			throw new NotFoundException("Friend request not found");
		if (r.receiverId !== currentID)
			throw new ForbiddenException("You can't accept this request")
		const senderName = (await this.prisma.user.findUnique({ where: { id: r.senderId } }))?.username;
		const receiverName = (await this.prisma.user.findUnique({ where: { id: currentID } }))?.username;
		await this.prisma.activityLogs.create({
			data: {
				action: Actions.ACCEPT_FRIEND,
				message: `You are now friends with ${senderName}`,
				userID: currentID,
			}
		});
		await this.prisma.activityLogs.create({
			data: {
				action: Actions.ACCEPT_FRIEND,
				message: `You are now friends with ${receiverName}`,
				userID: r.senderId,
			}
		});
		await this.prisma.friends.create({
			data: {
				user1Id: r.senderId,
				user2Id: currentID
			},
		});
		await this.prisma.friendRequest.delete({ where: { id } });
		return { message: "friend request accepted" };
	}

	async rejectFriend(id: string, currentID: string) {
		const r = await this.prisma.friendRequest.findMany({ where: { id } });
		if (!r.length)
			throw new NotFoundException("Friend request not found");
		if (r[0].receiverId !== currentID)
			throw new ForbiddenException("You can't reject this request")
		await this.prisma.friendRequest.delete({ where: { id } });
		return { message: "friend request rejected" };
	}
}