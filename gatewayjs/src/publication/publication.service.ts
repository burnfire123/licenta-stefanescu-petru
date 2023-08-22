import { Inject, Injectable } from "@nestjs/common";
import { Db } from "mongodb";
import { CRUDService } from "../business/crudservice/crudservice";
import { Publication } from "../models/Publication";
import { WithId } from "../models/WithId";
import CreateOperation from "../operations/CreateOperation";
import CreatePublicationOperation from "../operations/Publication/CreateOperation";
import UpdatePublicationOperation from "../operations/Publication/UpdateOperation";
import UpdateOperation from "../operations/UpdateOperation";
import { IPublicationService } from "./publication.interface";

@Injectable()
export class PublicationService
  extends CRUDService<Publication>
  implements IPublicationService
{
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "publication", {
      name: {
        presence: true,
        length: {
          minimum: 6,
        },
        type: "string",
      },
      url: {
        presence: true,
        length: {
          minimum: 6,
        },
        type: "string",
        url: true,
      },
      crawlerId: {
        presence: true,
      },
    });
  }

  protected createOperation: CreateOperation<Publication> =
    new CreatePublicationOperation(this.dbConnection);
  protected updateOperation: UpdateOperation<Publication> =
    new UpdatePublicationOperation(this.dbConnection);

  async create(data: Publication): Promise<WithId<Publication>> {
    return this.createOperation.execute(data);
  }

  async update(id: string, data: Publication): Promise<WithId<Publication>> {
    return this.updateOperation.execute({ _id: id, ...data });
  }
}
