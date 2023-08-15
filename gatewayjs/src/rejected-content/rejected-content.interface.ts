import { ObjectId } from "mongodb";
import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { RejectedContent } from "src/models/ContentFilter";

export interface IRejectedContentService extends ICRUDService<RejectedContent> {
  revertRejectedContent(id: ObjectId): Promise<RejectedContent>;
}
