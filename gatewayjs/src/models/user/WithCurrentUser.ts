import { UserDocument } from ".";

export type WithCurrentUser<T> = T & { currentUser: UserDocument };
