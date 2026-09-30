import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class FriendReqService {
	constructor(private prisma: PrismaService) { }

	async getFriendRequest(id: string) {
		let u = await this.prisma.user.findMany({ where: { id }, select: { username: true } });
		// console.log("current user: " + u[0].username);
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
		});
		if (!requests.length)
			return "No pending requests";
		return requests;
	}

	async acceptFriend(id: string, currentID: string) {
		let r = await this.prisma.friendRequest.findMany({ where: { id } });
		if (!r.length)
			throw new NotFoundException("Friend request not found");
		if (r[0].receiverId !== currentID)
			throw new ForbiddenException("You can't reject this request")
		return await this.prisma.$transaction([
			//* Create new row in Friend Model --( I wall add this Model )--
			this.prisma.friendRequest.findMany({
				where: { id },
				select: {
					id: true,
					sender: { select: { id: true, username: true } },
					receiver: { select: { id: true, username: true } }
				}
			}),
			//* Delete row from friendRequest Model
			this.prisma.friendRequest.delete({ where: { id } })
		])
	}

	async rejectFriend(id: string, currentID: string) {
		let r = await this.prisma.friendRequest.findMany({ where: { id } });
		if (!r.length)
			throw new NotFoundException("Friend request not found");
		if (r[0].receiverId !== currentID)
			throw new ForbiddenException("You can't reject this request")
		return await this.prisma.friendRequest.delete({ where: { id } });
	}
}