import { idJoiSchema } from "../../schemas/joi/id.joi.schema";
import { ValidateInputOperation } from "./validate-input.operation";

export class ValidateIdOperation extends ValidateInputOperation<string> {
	constructor() {
		super(idJoiSchema);
	}
	execute(data: string): Promise<void> {
		return super.execute(data);
	}
}
