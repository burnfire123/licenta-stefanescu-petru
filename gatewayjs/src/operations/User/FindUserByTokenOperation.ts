import { Db, WithId } from "mongodb";
import NotFoundError from "src/models/errors/NotFoundError";
import ValidationError from "src/models/errors/ValidationError";
import { User } from "src/models/User";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

type IInput = string;
type IOutput = WithId<User>;

export default class FindUserByTokenOperation extends Operation<
  IInput,
  IOutput
> {
  private findUserByIdOperation: FindByIdOperation<User> =
    new FindByIdOperation(this.dbConnection, this.entityName);
  constructor(dbConnection: Db) {
    super(dbConnection, "user");
  }
  async execute(data: string): Promise<WithId<User>> {
    if (!data) {
      throw new ValidationError("user");
    }
    const results = await this.dbConnection
      .collection("user")
      .aggregate([
        {
          $unwind: {
            path: "$passwords",
          },
        },
        {
          $match: {
            "passwords.token": data,
            "passwords.active": true,
          },
        },
        {
          $project: {
            _id: true,
          },
        },
      ])
      .toArray();
    if (!(results && results?.length)) {
      throw new NotFoundError("user");
    }
    const { _id: userId } = results[0];
    return this.findUserByIdOperation.execute(userId);
  }
}
