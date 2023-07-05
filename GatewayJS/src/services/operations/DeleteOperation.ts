import { PrismaClient } from "@prisma/client";
import { EntityName } from "../../models/EntityName";
import ValidationError from "../../models/errors/ValidationError";
import IValidatorConstraints from "../../models/IValidatorConstraints";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";

export default class DeleteOperation<Entity> extends Operation<string, Entity> {
  private findByIdOperation: FindByIdOperation<Entity>;
  constructor(dbConnection: PrismaClient, entityName: EntityName) {
    super(dbConnection, entityName);
    this.findByIdOperation = new FindByIdOperation(dbConnection, entityName);
  }
  async execute(data: string): Promise<Entity> {
    await this.findByIdOperation.execute(data);
    return this.entity.delete({
      where: {
        id: data,
      },
    });
  }
}
