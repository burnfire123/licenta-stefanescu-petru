import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { Role } from "./Authorization";
import { Crawler } from "./Crawler";
import { Learner } from "./Learner";

export enum UserStatus {
  active = "active",
  disabled = "disabled",
}

export interface UserPassword {
  value: string;
  active: boolean;
  token: string;
}

@Schema({
  timestamps: true,
})
export class User extends Document {
  @Prop({
    required: true,
  })
  firstName: string;
  @Prop({
    required: true,
  })
  lastName: string;
  @Prop({
    required: true,
    unique: true,
  })
  username: string;
  @Prop({
    required: true,
    default: "active",
    enum: ["active", "disabled"],
  })
  status: UserStatus;
  @Prop({
    required: true,
    default: [],
  })
  passwords: UserPassword[];
  @Prop({
    required: true,
    default: [],
    type: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "Crawler",
      },
    ],
  })
  crawlers?: Crawler[];
  @Prop({
    required: true,
    default: [],
    type: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "Learner",
      },
    ],
  })
  learners?: Learner[];
  @Prop({
    required: true,
    default: [],
    type: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "UserRole",
      },
    ],
  })
  roleAssignments: UserRole[];
}

export const UserSchema = SchemaFactory.createForClass(User);

@Schema({
  timestamps: true,
})
export class UserRole extends Document {
  @Prop({
    required: true,
    default: true,
  })
  active: boolean;
  roleId?: string;
  userId?: string;
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "Role",
  })
  role: Role;
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  })
  user: User;
}

export const UserRoleSchema = SchemaFactory.createForClass(UserRole);

export interface ILoginData {
  username: string;
  password: string;
}

export type WithCurrentUser<T extends Document> = T & { currentUser: User };
