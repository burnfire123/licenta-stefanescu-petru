import {
  IDeleteService,
  IFindByIdService,
  IGetAllService,
} from "../business/crudservice/crudservice.interface";
import { RejectedContent } from "../models/ContentFilter";

export interface IRejectedContentService
  extends IFindByIdService<RejectedContent>,
    IGetAllService<RejectedContent>,
    IDeleteService<RejectedContent> {
  revertRejectedContent(id: string): Promise<RejectedContent>;
}
