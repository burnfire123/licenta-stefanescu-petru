import { Db, ObjectId } from "mongodb";
import { Operation } from "../Operation";
import bcrypt from "bcrypt";
import { ILoginData, User, UserPassword } from "../../models/User";
import { ConflictException } from "@nestjs/common";

type IInput = ILoginData;
type IOutput = UserPassword & { userId: ObjectId };

export default class FindUserPasswordOperation extends Operation<
  IInput,
  IOutput
> {
  constructor(dbConnection: Db) {
    super(dbConnection, "user");
  }
  async execute(data: IInput): Promise<IOutput> {
    const { username, password } = data;
    const loginError = new ConflictException({
      error: "LOGIN_ERROR",
    });
    const results = await this.dbConnection
      .collection<User>(this.entityName)
      .aggregate<{ userId: ObjectId; password: UserPassword }>([
        {
          $unwind: {
            path: "$passwords",
          },
        },
        {
          $match: {
            status: "active",
            username,
            "passwords.active": true,
          },
        },
        {
          $project: {
            _id: false,
            userId: "$_id",
            password: "$passwords",
          },
        },
      ])
      .toArray();
    if (!results?.length) {
      throw loginError;
    }
    const [{ password: passwordResult, userId }] = results;
    if (!bcrypt.compareSync(password, passwordResult.value)) {
      throw loginError;
    }
    return {
      ...passwordResult,
      userId,
    };
  }
}
