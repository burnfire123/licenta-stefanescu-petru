import { NotFoundException } from "@nestjs/common";
import { IDeleteRepository } from "../../repositories/interfaces/deleterepository.interface";
import { IFindByIdRepository } from "../../repositories/interfaces/findbyidrepository.interface";
import { Operation } from "../operation";
import FindByIdOperation from "./find-by-id.operation";

export default class DeleteOperation<TEntity> extends Operation<
	string,
	TEntity
> {
	constructor(private repository: IDeleteRepository<TEntity> & IFindByIdRepository<TEntity>) {
		super();
		this.findByIdOperation = new FindByIdOperation(repository);
	}
	private readonly findByIdOperation: FindByIdOperation<TEntity>;
	async execute(data: string): Promise<TEntity> {
		if (!data) {
			throw new NotFoundException({
				id: data
			});
		}
		await this.findByIdOperation.execute(data);
		return this.repository.delete(data);
	}
}
