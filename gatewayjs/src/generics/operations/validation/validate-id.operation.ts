import { idJoiSchema } from "../../schemas/joischemas/id.joischema";
import { ValidateInputOperation } from "./validate-input.operation";

export class ValidateIdOperation extends ValidateInputOperation<string> {
	constructor() {
		super(idJoiSchema);
	}
	execute(data: string): Promise<void> {
		return super.execute(data);
	}
}
