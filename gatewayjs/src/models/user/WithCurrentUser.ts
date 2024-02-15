import { UserDocument } from ".";

export type WithCurrentUser<T> = Omit<T, "userId"> & { currentUser: UserDocument };
