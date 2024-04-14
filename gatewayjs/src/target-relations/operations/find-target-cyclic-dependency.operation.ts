import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { FindGraphCycle } from "../../utils/graph/GraphAlgorithms";
import Graph from "../../utils/graph/Graph";
import { faker } from "@faker-js/faker";
import { Target } from "../../targets/entities/target.entity";
import { Operation } from "../../generics/operations/operation";
import { ITargetRepository } from "../../targets/repositories/interfaces/target.repository.interface";
import { GetTargetRelationsOperation } from "../../targets/operations/get-target-relations.operation";
import { ITargetRelationRepository } from "src/src/target-relations/repositories/target-relation.repository.interface";

type IInput = { id: string };
type IOutput = boolean;

export default class FindTargetCyclicDependenciesOperation extends Operation<
	IInput,
	IOutput
> {
	constructor(targetRepository: ITargetRepository, targetRelationRepository: ITargetRelationRepository) {
		super();
		this.getTargetsOperation = new GetAllOperation(targetRepository);
		this.getTargetRelationsOperation = new GetTargetRelationsOperation(targetRelationRepository);
	}
	private readonly getTargetsOperation: GetAllOperation<Target>;
	private readonly getTargetRelationsOperation: GetTargetRelationsOperation;
	private async createDependenciesGraph(
		currentTarget: IInput,
	): Promise<Graph<string>> {
		const graph = new Graph<string>();
		const targets = await this.getTargetsOperation.execute();
		for (const target of targets) {
			const targetRelations = await this.getTargetRelationsOperation.execute(target.id);
			for (const relation of targetRelations) {
				if (relation.targetAId === target.id) {
					graph.addEdge(target.id, relation.targetBId);
				} else if (relation.targetBId === target.id) {
					graph.addEdge(target.id, relation.targetAId);
				}
			}
		}
		const currentTargetRelations = await this.getTargetRelationsOperation.execute(currentTarget.id);
		for (const relation of currentTargetRelations) {
			if (relation.targetAId === currentTarget.id) {
				graph.addEdge(currentTarget.id, relation.targetBId);
			} else if (relation.targetBId === currentTarget.id) {
				graph.addEdge(currentTarget.id, relation.targetAId);
			}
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
