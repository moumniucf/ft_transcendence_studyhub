import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class FriendsService {
	constructor(private prisma: PrismaService) { }

	async getMyFriends(currentId: string) {
		const r = await this.prisma.friends.findMany({
			where: {
				OR: [
					{ user1Id: currentId },
					{ user2Id: currentId }
				],
			},
			select: {
				id: true,
				user1Id: true,
				user2Id: true,
				user1: { select: { username: true } },
				user2: { select: { username: true } },
			}
		});
		if (!r.length)
			return {message: "You have no friends"}
		// console.log("currentId: " + (await this.prisma.user.findUnique({ where: { id: currentId } }))?.username);
		// return r.map(n => n.user1Id === currentId ? n.user2.username : n.user1.username);
		return r.map(n => n.id);
	}

	async deleteFriend(id: string, currentId: string) {
		let r = await this.prisma.friends.findUnique({ where: { id } });
		if (!r)
			throw new NotFoundException("Friend not found");
		if (r.user1Id !== currentId && r.user2Id !== currentId)
			throw new ForbiddenException("You can't delete friend");
		return await this.prisma.friends.delete({ where: { id }, select: { id: true } });
	}
}