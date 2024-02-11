import { Operation } from "../Operation";
import GetAllOperation from "../GetAllOperation";
import { FindGraphCycle } from "../../utils/graph/GraphAlgorithms";
import Graph from "../../utils/graph/Graph";
import { Model } from "mongoose";
import { faker } from "@faker-js/faker";
import { Target } from "src/src/models/target";
import { TargetDTO } from "src/src/models/target/dto";

type IInput = Pick<TargetDTO, "relations"> & { id?: string };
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
        graph.addEdge(target.id, relation.otherId.toString());
      }
    }
    for (const relation of currentTarget.relations) {
      graph.addEdge(currentTarget.id, relation.otherId.toString());
    }
    return graph;
  }
  async execute(data: IInput): Promise<boolean> {
    const currentTargetId = data.id || faker.database.mongodbObjectId();
    const graph = await this.createDependenciesGraph({
      ...data,
      id: currentTargetId,
    });
    return new FindGraphCycle(graph).execute(currentTargetId);
  }
}
