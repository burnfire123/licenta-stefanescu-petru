import Joi from "joi";
import { Entity } from "../../domain/entity.interface";
import { idJoiSchema } from "../../joischemas/id.joischema";
import { IUpdateRepository } from "../../repositories/interfaces/updaterepository.interface";
import { Operation } from "../operation";

export class UpdateOperation<TUpdateEntityDto, TEntity extends Entity> extends Operation<TUpdateEntityDto & { id: string }, TEntity> {
	constructor(private repository: IUpdateRepository<TUpdateEntityDto, TEntity>, private joiSchema: Joi.Schema) {
		super();
	}
	protected async validateUpdateData(id: string, data: TUpdateEntityDto) {
		return Promise.all([
			idJoiSchema.validateAsync(id),
			this.joiSchema.validateAsync(data, { abortEarly: false }),
		]);
	}
	async execute(data: TUpdateEntityDto & { id: string }): Promise<TEntity> {
		await this.validateUpdateData(data.id, data);
		return this.repository.update(data.id, data);
	}

}