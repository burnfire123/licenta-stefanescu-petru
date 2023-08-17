import { ObjectId } from "mongodb";
import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { RejectedContent } from "../models/ContentFilter";

export interface IRejectedContentService extends ICRUDService<RejectedContent> {
  revertRejectedContent(id: ObjectId): Promise<RejectedContent>;
}
