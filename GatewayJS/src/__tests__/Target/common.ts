import { EntityName } from "../../models/EntityName";
import { Target } from "../../models/Target";
import TargetService, { ITargetService } from "../../services/TargetService";
import { mockTarget } from "../utils";

export const entityName: EntityName = "target";
export type Entity = Target;
export type ServiceInterface = ITargetService;
export const ServiceImpl = TargetService;
export const collections: EntityName[] = [entityName];
export const mockEntity = mockTarget;