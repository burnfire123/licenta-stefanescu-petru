import { ObjectId } from "mongodb";
import { BasicEntity } from "./BasicEntity";
import { Crawler } from "./Crawler";
import { Learner } from "./Learner";

export enum UserStatus {
  active = "active",
  disabled = "disabled",
}

export interface UserPassword extends BasicEntity {
  value: string;
  active: boolean;
  token: string;
}

export interface UserRole extends BasicEntity {
  active: boolean;
  roleId: ObjectId;
  userId: ObjectId;
}

export interface User extends BasicEntity {
  firstName: string;
  lastName: string;
  username: string;
  status: UserStatus;
  passwords: UserPassword[];
  crawlers?: Crawler[];
  learners?: Learner[];
}

export interface ILoginData {
  username: string;
  password: string;
}
