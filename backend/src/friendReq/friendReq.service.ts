import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class FriendReqService {
	constructor(private prisma: PrismaService) { }

	async getFriendRequest(id: string) {
		let u = await this.prisma.user.findMany({ where: { id }, select: { username: true } });
		console.log("current user: " + u[0].username);
		const requests = await this.prisma.friendRequest.findMany({
			where: {
				OR: [
					{ senderId: id },
					{ receiverId: id }
				]
			},
			select: {
				sender: { select: { id: true, username: true } },
				receiver: { select: { id: true, username: true } }
			},
		});
		if (!requests.length)
			return "No pending requests";
		return requests;
	}

	async acceptFriend(senderId: string, receiverId: string) {
		//const r = await this.prisma.friendRequest.findMany({ where: { senderId } });
		//if (!r.length)
		//	throw new NotFoundException("Friend request not found")
		//return await this.prisma.$transaction([
		//	//* Create new row in Friend Model
		//	this.prisma.friendRequest.findMany({
		//		where: { senderId },
		//		select: {
		//			id: true,
		//			receiver: {
		//				select: { id: true, username: true }
		//			}
		//		}
		//	}),
		//	//* Delete row from friendRequest Model
		//	this.prisma.friendRequest.deleteMany({ where: { senderId } })
		//])
		return "Accepted";
	}

	async rejectFriend(senderId: string, receiverId: string) {
		////const r = await this.prisma.friendRequest.findMany({ where: { senderId } });
		////if (!r.length)
		////	throw new NotFoundException("Friend request not found")
		////return await this.prisma.friendRequest.deleteMany({ where: { senderId } });
		//const requests = await this.prisma.friendRequest.findMany({
		//	where: { id: senderId },
		//});

		//if (!requests.length)
		//	throw new NotFoundException("Friend request not found");

		//const request = requests[0]; // have to pull it out of the array yourself

		//if (request.receiverId !== receiverId)
		//	throw new ForbiddenException("This request is not yours to reject");

		//return this.prisma.friendRequest.delete({ where: { id: senderId } });

		//return await this.prisma.friendRequest.deleteMany({ where: { senderId } });
		return "Rejected";
	}
}