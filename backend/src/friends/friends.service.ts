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
				user1: { select: { id: true, username: true } },
				user2: { select: { id: true, username: true } },
			}
		});
		return r;
	}

	async deleteFriend(id: string, currentId: string) {
		let r = await this.prisma.friends.findUnique({ where: { id } });
		if (!r)
			throw new NotFoundException("Friend not found");
		if (r.user1Id !== currentId && r.user2Id !== currentId)
			throw new ForbiddenException("You can't delete friend");
		await this.prisma.friends.delete({ where: { id } });
		return { message: "friend deleted" }
	}
}