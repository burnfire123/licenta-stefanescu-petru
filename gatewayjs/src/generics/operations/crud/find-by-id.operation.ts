import { NotFoundException } from "@nestjs/common";
import { IFindByIdRepository } from "../../repositories/interfaces/findbyidrepository.interface";
import { Operation } from "../operation";

export default class FindByIdOperation<TEntity> extends Operation<
	string,
	TEntity
> {
	constructor(private readonly repository: IFindByIdRepository<TEntity>) {
		super();
	}
	async execute(data: string): Promise<TEntity> {
		if (!data) {
			throw new NotFoundException({
				id: data,
			});
		}
		const result = await this.repository.findById(data);
		if (!result) {
			throw new NotFoundException({
				id: data
			});
		}
		return result;
	}
}
