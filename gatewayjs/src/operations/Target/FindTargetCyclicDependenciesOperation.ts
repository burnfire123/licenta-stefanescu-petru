import { Db } from "mongodb";
import { Operation } from "../Operation";
import GetAllOperation from "../GetAllOperation";
import { EntityName } from "../../models/EntityName";
import { Target } from "../../models/Target";
import { FindGraphCycle } from "../../utils/graph/GraphAlgorithms";
import Graph from "../../utils/graph/Graph";
import { WithId } from "src/src/models/WithId";

type IInput = Pick<WithId<Target>, "_id" | "relations">;
type IOutput = boolean;

export default class FindTargetCyclicDependenciesOperation extends Operation<
  IInput,
  IOutput
> {
  constructor(dbConnection: Db, entityName: EntityName) {
    super(dbConnection, entityName);
  }
  private getTargets: GetAllOperation<Target> = new GetAllOperation(
    this.dbConnection,
    this.entityName,
  );
  private async createDependenciesGraph(
    currentTarget: IInput,
  ): Promise<Graph<string>> {
    const graph = new Graph<string>();
    const targets = await this.getTargets.execute();
    for (const target of targets) {
      for (const relation of target.relations) {
        graph.addEdge(target._id.toString(), relation.otherId.toString());
      }
    }
    for (const relation of currentTarget.relations) {
      graph.addEdge(currentTarget._id.toString(), relation.otherId.toString());
    }
    return graph;
  }
  async execute(data: IInput): Promise<boolean> {
    const graph = await this.createDependenciesGraph(data);
    return new FindGraphCycle(graph).execute(data._id.toString());
  }
}
