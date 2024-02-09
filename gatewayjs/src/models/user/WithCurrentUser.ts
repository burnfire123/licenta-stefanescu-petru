import { User } from ".";

export type WithCurrentUser<T extends Document> = T & { currentUser: User };
