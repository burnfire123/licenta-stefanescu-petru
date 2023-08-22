import { Db, ObjectId } from "mongodb";
import { WithId } from "src/src/models/WithId";
import { EntityName } from "../../models/EntityName";
import { Target, TargetRelationKind } from "../../models/Target";
import { Operation } from "../Operation";

type IInput = WithId<Pick<Target, "relations">>;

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
          this.dbConnection.collection<Target>(this.entityName).updateOne(
            {
              _id: new ObjectId(r.otherId),
            },
            {
              $addToSet: {
                relations: {
                  active: true,
                  data: r.data,
                  kind: oppositeKind,
                  otherId: data._id.toString(),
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
  constructor(dbConnection: Db, entityName: EntityName) {
    super(dbConnection, entityName);
  }
}
