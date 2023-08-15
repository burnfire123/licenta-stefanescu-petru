import { WithId } from "mongodb";
import { User } from "./User";

export interface BasicEntity {
  createdAt?: Date;
  updatedAt?: Date;
}

export type WithCurrentUser<T> = {
  currentUser: WithId<User>;
} & T;
