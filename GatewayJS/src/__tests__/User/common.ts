import { EntityName } from "../../models/EntityName";
import { Publication } from "../../models/Publication";
import { IUserService, UserService } from "../../services/UserService";
import { mockUser } from "../utils";

export const entityName: EntityName = "user";
export type Entity = Publication;
export type ServiceInterface = IUserService;
export const ServiceImpl = UserService;
export const collections: EntityName[] = [entityName, "userRole"];
export const mockEntity = mockUser;