import {
  IDeleteService,
  IFindByIdService,
  IGetAllService,
} from "../business/crudservice/crudservice.interface";
import { RejectedContent, RejectedContentDocument } from "../models/rejectedcontent";

export interface IRejectedContentService
  extends IFindByIdService<RejectedContentDocument>,
    IGetAllService<RejectedContent>,
    IDeleteService<RejectedContentDocument> {
  revertRejectedContent(id: string): Promise<RejectedContentDocument>;
}
