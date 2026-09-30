import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class FriendReqService {
	constructor(private prisma: PrismaService) { }

	async getFriendRequest() {
		const requests = await this.prisma.friendRequest.findMany({
			select: {
				id: true,
				receiver: {
					select: { id: true, username: true },
				},
			},
		});
		if (!requests.length)
			return "No pending requests";
		return requests;
	}

	async acceptFriend(receiverId: string) {
		const r = await this.prisma.friendRequest.findMany({ where: { receiverId } });
		if (!r.length)
			throw new NotFoundException("Friend request not found")
		return await this.prisma.$transaction([
			//* Create new row in Friend Model
			this.prisma.friendRequest.findMany({
				where: { receiverId },
				select: {
					id: true,
					receiver: {
						select: { id: true, username: true }
					}
				}
			}),
			//* Delete row from friendRequest Model
			this.prisma.friendRequest.deleteMany({ where: { receiverId } })
		])
	}

	async rejectFriend(receiverId: string) {
		const r = await this.prisma.friendRequest.findMany({ where: { receiverId } });
		if (!r.length)
			throw new NotFoundException("Friend request not found")
		return await this.prisma.friendRequest.deleteMany({ where: { receiverId } });
	}
}