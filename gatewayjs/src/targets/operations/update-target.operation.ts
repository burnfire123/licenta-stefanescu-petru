import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";

type TInput = WithId<UpdateTargetDto>;
type TOutput = Target;

export class UpdateTargetOperation extends Operation<TInput, TOutput> {
	constructor(private targetRepository: ITargetRepository, private targetJoiSchema: Joi.ObjectSchema) {
		super();
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
	}
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	async execute(data: TInput): Promise<Target> {
		await Promise.all([
			idJoiSchema.validateAsync(data.id, { abortEarly: false }),
			this.targetJoiSchema.validateAsync(data, { abortEarly: false }),
		]);
		await this.findTargetByIdOperation.execute(data.id);
		return this.targetRepository.update(data.id, data);
	}

}