import { ObjectId } from "mongodb";
import { BasicEntity } from "./BasicEntity";
import { User } from "./User";

export interface LearnerConfig extends BasicEntity {
  name: string;
  value: string;
  learner: Learner;
}

export interface Learner extends BasicEntity {
  active: boolean;
  user?: User;
  userId?: ObjectId;
  configs: LearnerConfig[];
}
