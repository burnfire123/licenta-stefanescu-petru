import Joi from "joi";
import { Entity } from "../../domain/entity.interface";
import { ICreateRepository } from "../../repositories/interfaces/createrepository.interface";
import { Operation } from "../operation";

export class CreateOperation<TCreateEntityDto, TEntity extends Entity> extends Operation<TCreateEntityDto, TEntity> {
	constructor(private readonly repository: ICreateRepository<TCreateEntityDto, TEntity>, private readonly joiSchema: Joi.Schema) {
		super();
	}
	protected async validateCreateData(data: TCreateEntityDto) {
		return this.joiSchema.validateAsync(data, { abortEarly: false });
	}
	async execute(data: TCreateEntityDto): Promise<TEntity> {
		await this.validateCreateData(data);
		return this.repository.create(data);
	}

}