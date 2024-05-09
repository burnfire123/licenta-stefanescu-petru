import Joi from "joi";
import { Operation } from "../operation";

export class ValidateInputOperation<TInput> extends Operation<TInput, void> {
	execute(data: TInput): Promise<void> {
		return this.joiSchema.validateAsync(data, { abortEarly: false });
	}
	constructor(private joiSchema: Joi.Schema) {
		super();
	}
}
