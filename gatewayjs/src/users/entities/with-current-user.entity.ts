import { User } from "@prisma/client";

export type WithCurrentUser<T> = Omit<T, "userId"> & {
	currentUser: User;
};
