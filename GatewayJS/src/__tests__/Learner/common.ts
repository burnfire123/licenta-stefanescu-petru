import { EntityName } from "../../models/EntityName";
import { Learner } from "../../models/Learner";
import { ILearnerService, LearnerService } from "../../services/LearnerService";
import { mockLearner } from "../utils";

export const entityName: EntityName = "learner";
export type Entity = Learner;
export type ServiceInterface = ILearnerService;
export const ServiceImpl = LearnerService;
export const collections: EntityName[] = [entityName, "user", "userRole"];
export const mockEntity = mockLearner;