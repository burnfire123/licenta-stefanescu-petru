import { Operation } from "../Operation";
import GetAllOperation from "../GetAllOperation";
import { Target } from "../../models/Target";
import { FindGraphCycle } from "../../utils/graph/GraphAlgorithms";
import Graph from "../../utils/graph/Graph";
import { Model } from "mongoose";

type IInput = Pick<Target, "id" | "relations">;
type IOutput = boolean;

export default class FindTargetCyclicDependenciesOperation extends Operation<
  IInput,
  IOutput
> {
  constructor(private readonly targetModel: Model<Target>) {
    super();
  }
  private getTargets: GetAllOperation<Target> = new GetAllOperation(
    this.targetModel,
  );
  private async createDependenciesGraph(
    currentTarget: IInput,
  ): Promise<Graph<string>> {
    const graph = new Graph<string>();
    const targets = await this.getTargets.execute();
    for (const target of targets) {
      for (const relation of target.relations) {
        graph.addEdge(target.id, relation.otherId);
      }
    }
    for (const relation of currentTarget.relations) {
      graph.addEdge(currentTarget.id, relation.otherId);
    }
    return graph;
  }
  async execute(data: IInput): Promise<boolean> {
    const graph = await this.createDependenciesGraph(data);
    return new FindGraphCycle(graph).execute(data.id);
  }
}
