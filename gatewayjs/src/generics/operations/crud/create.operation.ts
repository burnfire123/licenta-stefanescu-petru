import Joi from "joi";
import { Entity } from "../../domain/entity.interface";
import { ICreateRepository } from "../../repositories/interfaces/createrepository.interface";
import { Operation } from "../operation";
import { ValidateInputOperation } from "../validation/validate-input.operation";

export class CreateOperation<
	TCreateEntityDto,
	TEntity extends Entity,
> extends Operation<TCreateEntityDto, TEntity> {
	protected readonly validateOperation: ValidateInputOperation<TCreateEntityDto>;
	constructor(
		protected readonly repository: ICreateRepository<TCreateEntityDto, TEntity>,
		joiSchema: Joi.Schema,
	) {
		super();
		this.validateOperation = new ValidateInputOperation(joiSchema);
	}
	async execute(data: TCreateEntityDto): Promise<TEntity> {
		await this.validateOperation.execute(data);
		return this.repository.create(data);
	}
}
