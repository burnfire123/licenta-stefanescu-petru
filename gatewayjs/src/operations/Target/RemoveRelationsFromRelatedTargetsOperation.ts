import { Db, ObjectId } from "mongodb";
import { WithId } from "src/src/models/WithId";
import { EntityName } from "../../models/EntityName";
import { TargetRelation, Target } from "../../models/Target";
import { Operation } from "../Operation";

type IInput = string | Array<WithId<TargetRelation>>;
type IOutput = void;
export default class RemoveRelationsFromRelatedTargetsOperation extends Operation<
  IInput,
  IOutput
> {
  constructor(dbConnection: Db, entityName: EntityName) {
    super(dbConnection, entityName);
  }
  private async removeByTargetId(data: ObjectId) {
    return this.dbConnection.collection<Target>(this.entityName).updateMany(
      {
        relations: {
          $elemMatch: {
            otherId: data,
          },
        },
      },
      {
        $pull: {
          relations: {
            otherId: data.toString(),
          },
        },
      },
    );
  }
  async execute(data: IInput): Promise<void> {
    if (typeof data === "string") {
      await this.removeByTargetId(new ObjectId(data as unknown as string));
    } else {
      await this.removeByRelations(data);
    }
  }
  async removeByRelations(data: Array<WithId<TargetRelation>>) {
    const ids = data.map((r) => r._id);
    return this.dbConnection.collection<Target>(this.entityName).updateMany(
      {
        relations: {
          $elemMatch: {
            _id: {
              $in: ids,
            },
          },
        },
      },
      {
        $pull: {
          relations: {
            _id: {
              $in: ids,
            },
          },
        },
      },
    );
  }
}
