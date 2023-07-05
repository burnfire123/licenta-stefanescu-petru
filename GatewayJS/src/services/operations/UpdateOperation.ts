import { PrismaClient } from "@prisma/client";
import { EntityName } from "../../models/EntityName";
import ValidationError from "../../models/errors/ValidationError";
import IValidatorConstraints from "../../models/IValidatorConstraints";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";

export default class UpdateOperation<Entity> extends Operation<Entity & { id: string, currentUser?: any }, Entity> {
  private findByIdOperation: FindByIdOperation<Entity>;
  constructor(dbConnection: PrismaClient, entityName: EntityName, constraints: IValidatorConstraints) {
    super(dbConnection, entityName, constraints);
    this.findByIdOperation = new FindByIdOperation(dbConnection, entityName, constraints);
  }
  async execute(data: Entity & { id: string, currentUser?: any }): Promise<Entity> {
    const errors = this.validate(data);
    const { id } = data;
    if (errors) {
      throw new ValidationError(this.entityName, "", errors);
    }
    const found = await this.findByIdOperation.execute(id);
    return this.entity.update({
      where: {
        id,
      },
      data: {...data, currentUser: undefined },
    });
  }
}
