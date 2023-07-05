import ValidationError from "../../models/errors/ValidationError";
import { Operation } from "./Operation";

export default class CreateOperation<Entity, IOutput = Entity> extends Operation<Entity & { currentUser?: any }, IOutput> {
  execute(data: Entity & { currentUser?: any }): Promise<IOutput> {
    const errors = this.validate(data);
    if (errors) {
      throw new ValidationError(this.entityName, "", errors);
    }
    return this.entity.create({
      data: { ...data, currentUser: undefined },
    });
  }
}
