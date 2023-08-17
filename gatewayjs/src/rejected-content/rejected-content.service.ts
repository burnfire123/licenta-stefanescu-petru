import { Inject, Injectable } from "@nestjs/common";
import { ObjectId, Db } from "mongodb";
import { CRUDService } from "../business/crudservice/crudservice";
import { RejectedContent } from "../models/ContentFilter";
import RevertRejectedContentOperation from "../operations/RejectedContent/RevertRejectedContent";
import { IRejectedContentService } from "./rejected-content.interface";

@Injectable()
export class RejectedContentService
  extends CRUDService<RejectedContent>
  implements IRejectedContentService
{
  async revertRejectedContent(id: ObjectId): Promise<RejectedContent> {
    return this.revertRejectedContentOperation.execute(id);
  }
  private revertRejectedContentOperation: RevertRejectedContentOperation =
    new RevertRejectedContentOperation(this.dbConnection);
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "rejectedContent", {});
  }
}
