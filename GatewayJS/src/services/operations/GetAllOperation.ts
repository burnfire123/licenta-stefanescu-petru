import _ from "lodash";
import { Operation } from "./Operation";

export default class GetAllOperation<Entity> extends Operation<void, Entity[]> {
  async execute(): Promise<Entity[]> {
    const options: any = {};
    if (!(_.isEmpty(this.includedChildren))) {
      options.include = this.includedChildren;
    }
    return this.entity.findMany(options);
  }
}
