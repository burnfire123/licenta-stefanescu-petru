import { EntityName } from "../../models/EntityName";
import { Publication } from "../../models/Publication";
import { IPublicationService, PublicationService } from "../../services/PublicationService";
import { mockPublication } from "../utils";

export const entityName: EntityName = "publication";
export type Entity = Publication;
export type ServiceInterface = IPublicationService;
export const ServiceImpl = PublicationService;
export const collections: EntityName[] = [entityName, "crawler"];
export const mockEntity = mockPublication;