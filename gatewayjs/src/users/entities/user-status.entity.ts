import { UserStatus as PrismaUserStatus } from "@prisma/client";

export const UserStatus = PrismaUserStatus;
export type UserStatusType = "active" | "disabled";
export const UserStatusEnum = {
	active: "active",
	disabled: "disabled"
}
