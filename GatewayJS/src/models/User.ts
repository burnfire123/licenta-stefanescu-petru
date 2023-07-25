import { BasicEntity } from "./BasicEntity";
import { Crawler } from "./Crawler";
import { Learner } from "./Learner";
import { Role } from "./Authorization";

export enum UserStatus {
  active="active",
  disabled="disabled",
}

export interface UserPassword extends BasicEntity {
  value: string;
  active: boolean;
  token: string;
  user?: User;
  userId?: string;
}

export interface UserRole extends BasicEntity {
  active: boolean;
  user: User;
  role: Role;
}

export interface User extends BasicEntity {
  firstName: string;
  lastName: string;
  username: string;
  status: UserStatus;
  passwords: UserPassword[];
  roles: UserRole[];
  crawlers: Crawler[];
  learners: Learner[];
}
