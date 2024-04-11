import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { FindGraphCycle } from "../../utils/graph/GraphAlgorithms";
import Graph from "../../utils/graph/Graph";
import { faker } from "@faker-js/faker";
import { Target } from "../entities/target.entity";
import { Operation } from "../../generics/operations/operation";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";

type IInput = Pick<Target, "relations"> & { id?: string };
type IOutput = boolean;

export default class FindTargetCyclicDependenciesOperation extends Operation<
	IInput,
	IOutput
> {
	constructor(targetRepository: ITargetRepository) {
		super();
		this.getTargetsOperation = new GetAllOperation(targetRepository);
	}
	private getTargetsOperation: GetAllOperation<Target>;
	private async createDependenciesGraph(
		currentTarget: IInput,
	): Promise<Graph<string>> {
		const graph = new Graph<string>();
		const targets = await this.getTargetsOperation.execute();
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
