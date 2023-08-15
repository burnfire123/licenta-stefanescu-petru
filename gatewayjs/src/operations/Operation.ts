import { Db } from "mongodb";
import { EntityName } from "src/models/EntityName";
import IValidatorConstraints from "src/validator-constraints/validator-constraints.interface";
import validate from "validate.js";

export interface IOperation<IInput, IOutput> {
  execute(data: IInput): Promise<IOutput>;
}

export abstract class Operation<IInput, IOutput>
  implements IOperation<IInput, IOutput>
{
  constructor(
    protected dbConnection: Db,
    protected entityName?: EntityName,
    private constraints?: IValidatorConstraints,
  ) {}
  abstract execute(data: Partial<IInput>): Promise<IOutput>;
  protected customValidation(data, constraints: IValidatorConstraints) {
    return validate(data, constraints, {
      fullMessages: true,
    });
  }
  protected validate(entity: Partial<IInput>) {
    return this.customValidation(entity, this.constraints);
  }
}
