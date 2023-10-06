import { Model } from "mongoose";
import { TargetRelation, Target } from "../../models/Target";
import { Operation } from "../Operation";

type IInput = string | Array<TargetRelation>;
type IOutput = void;
export default class RemoveRelationsFromRelatedTargetsOperation extends Operation<
  IInput,
  IOutput
> {
  constructor(private readonly targetModel: Model<Target>) {
    super();
  }
  private async removeByTargetId(data: string) {
    return this.targetModel.updateMany(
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
      await this.removeByTargetId(data);
    } else {
      await this.removeByRelations(data);
    }
  }
  async removeByRelations(data: Array<TargetRelation>) {
    const ids = data.map((r) => r._id);
    return this.targetModel.updateMany(
      {
        relations: {
          $elemMatch: {
            id: {
              $in: ids,
            },
          },
        },
      },
      {
        $pull: {
          relations: {
            id: {
              $in: ids,
            },
          },
        },
      },
    );
  }
}
