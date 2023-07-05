import { PrismaClient } from "@prisma/client";
import validate from "validate.js";
import { EntityName } from "../../models/EntityName";
import IValidatorConstraints from "../../models/IValidatorConstraints";

export interface IOperation<IInput, IOutput> {
  execute(data: IInput): Promise<IOutput>;
}

export abstract class Operation<IInput, IOutput>
  implements IOperation<IInput, IOutput> {
  constructor(
    protected dbConnection: PrismaClient,
    protected entityName?: EntityName,
    private constraints?: IValidatorConstraints,
    protected includedChildren: { [key: string]: boolean } = {},
  ) {
  }
  protected get entity(): any {
    return this.dbConnection[this.entityName];
  }
  abstract execute(data: IInput): Promise<IOutput>;
  protected customValidation(data: any, constraints: IValidatorConstraints) {
    return validate(data, constraints, {
      fullMessages: true,
    });
  }
  protected validate(entity: IInput): any {
    return this.customValidation(entity, this.constraints);
  }
}
