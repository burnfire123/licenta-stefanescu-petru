import { UserStatus as PrismaUserStatus } from "@prisma/client";

export const UserStatus = PrismaUserStatus;
export const UserStatusEnum = {
	active: "active",
	disabled: "disabled"
}
