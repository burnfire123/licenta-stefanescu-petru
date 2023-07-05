import _ from "lodash";
import NotFoundError from "../../models/errors/NotFoundError";
import { Operation } from "./Operation";

export default class FindByIdOperation<Entity> extends Operation<string, Entity> {
  async execute(data: string): Promise<Entity> {
    const options: any = {
      where: {
        id: data,
      },
    };
    if (!(_.isEmpty(this.includedChildren))) {
      options.include = this.includedChildren;
    }
    const results = await this.entity.findUnique(options);
    if (!results) {
      throw new NotFoundError(this.entityName, { id: data });
    }
    return results;
  }
}
