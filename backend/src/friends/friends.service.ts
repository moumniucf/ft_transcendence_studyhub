import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class FriendsService {
	constructor(private prisma: PrismaService) { }

	async getMyFriends(currentId: string, page: number) {
		const where = {
			OR: [
				{ user1Id: currentId },
				{ user2Id: currentId }
			]
		}
		const n = 12;
		//return await this.prisma.$transaction([
		//	this.prisma.friends.findMany({
		//		where,
		//		select: {
		//			id: true,
		//			user1: { select: { id: true, username: true } },
		//			user2: { select: { id: true, username: true } },
		//		},
		//		skip: n * (page - 1),
		//		take: n,
		//	}),
		//	this.prisma.friends.count({ where })
		//])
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
			},
			skip: n * (page - 1),
			take: n,
		});
		return r;
	}

	async numberOfFriends(currentId: string) {
		return await this.prisma.friends.count({
			where: {
				OR: [
					{ user1Id: currentId },
					{ user2Id: currentId }
				],
			},
		})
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