import Joi from "joi";
import { Entity } from "../../domain/entity.interface";
import { idJoiSchema } from "../../schemas/joischemas/id.joischema";
import { IFindByIdRepository } from "../../repositories/interfaces/findbyidrepository.interface";
import { IUpdateRepository } from "../../repositories/interfaces/updaterepository.interface";
import { Operation } from "../operation";
import { ValidateIdOperation } from "../validation/validate-id.operation";
import { ValidateInputOperation } from "../validation/validate-input.operation";
import FindByIdOperation from "./find-by-id.operation";

export class UpdateOperation<
	TUpdateEntityDto,
	TEntity extends Entity,
> extends Operation<TUpdateEntityDto & { id: string }, TEntity> {
	constructor(
		private repository: IUpdateRepository<TUpdateEntityDto, TEntity> & IFindByIdRepository<TEntity>,
		private joiSchema: Joi.Schema,
	) {
		super();
	}
	private readonly validateInputOperation: ValidateInputOperation<TUpdateEntityDto> =
		new ValidateInputOperation(this.joiSchema);
	private readonly validateIdOperation: ValidateIdOperation =
		new ValidateIdOperation();
	private readonly findByIdOperation: FindByIdOperation<TEntity> = new FindByIdOperation(this.repository);
	protected async validateUpdateData(id: string, data: TUpdateEntityDto) {
		return Promise.all([
			this.validateIdOperation.execute(id),
			this.validateInputOperation.execute(data),
		]);
	}
	async execute(data: TUpdateEntityDto & { id: string }): Promise<TEntity> {
		await this.validateUpdateData(data.id, data);
		await this.findByIdOperation.execute(data.id);
		return this.repository.update(data.id, data);
	}
}
