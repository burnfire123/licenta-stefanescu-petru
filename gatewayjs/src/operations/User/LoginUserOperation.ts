import { Db } from "mongodb";
import { Operation } from "../Operation";
import FindUserPasswordOperation from "./FindUserPasswordOperation";

interface IInput {
  username: string;
  password: string;
}

type IOutput = { token: string };

export default class LoginUserOperation extends Operation<IInput, IOutput> {
  private findUserPasswordOperation: FindUserPasswordOperation =
    new FindUserPasswordOperation(this.dbConnection);
  constructor(dbConnection: Db) {
    super(dbConnection, null);
  }
  async execute(data: IInput): Promise<IOutput> {
    const currentPassword = await this.findUserPasswordOperation.execute(data);
    return {
      token: currentPassword.token,
    };
  }
}
