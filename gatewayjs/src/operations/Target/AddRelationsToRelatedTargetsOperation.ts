import { Model } from "mongoose";
import { Target, TargetRelationKind } from "../../models/Target";
import { Operation } from "../Operation";

type IInput = Pick<Target, "relations" | "id">;

export default class AddRelationsToRelatedTargetsOperation extends Operation<
  IInput,
  void
> {
  private async addRelationsByKind(
    data: Partial<IInput>,
    kind: TargetRelationKind,
  ): Promise<void> {
    const oppositeKind: TargetRelationKind =
      kind === "child" ? "parent" : "child";
    await Promise.all(
      data.relations
        .filter((r) => r.kind === kind)
        .map((r) =>
          this.targetModel.updateOne(
            {
              id: r.otherId,
            },
            {
              $addToSet: {
                relations: {
                  active: true,
                  data: r.data,
                  kind: oppositeKind,
                  otherId: data.id.toString(),
                },
              },
            },
          ),
        ),
    );
  }
  async execute(data: Partial<IInput>): Promise<void> {
    await this.addRelationsByKind(data, "child");
    await this.addRelationsByKind(data, "parent");
  }
  constructor(private readonly targetModel: Model<Target>) {
    super();
  }
}
