import { ConflictException, NotFoundException } from "@nestjs/common";
import { Db } from "mongodb";
import { WithId } from "src/src/models/WithId";
import { User } from "../../models/User";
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
      throw new ConflictException({
        entity: "user",
        error: "No token provided",
      });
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
      throw new NotFoundException({
        entity: "user",
        token: data,
      });
    }
    const { _id: userId } = results[0];
    return this.findUserByIdOperation.execute(userId);
  }
}
