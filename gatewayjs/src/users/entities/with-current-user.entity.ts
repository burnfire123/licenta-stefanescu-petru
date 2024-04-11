import { User } from "./user.entity";

export type WithCurrentUser<T> = Omit<T, "userId"> & {
	currentUser: User;
};
