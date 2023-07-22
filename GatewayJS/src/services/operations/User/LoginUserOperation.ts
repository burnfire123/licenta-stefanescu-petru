import { Db } from "mongodb";
import { Operation } from "../Operation";
import PasswordUtils from "./PasswordUtils";

interface IInput {
  username: string;
  password: string;
}

type IOutput = { token: string };

export default class LoginUserOperation extends Operation<IInput, IOutput> {
  private passwordUtils: PasswordUtils;
  constructor(dbConnection: Db) {
    super(dbConnection, null);
    this.passwordUtils = new PasswordUtils(dbConnection);
  }
  async execute(data: IInput): Promise<IOutput> {
    const currentPassword = await this.passwordUtils.searchUserPassword(data);
    return {
      token: currentPassword.token,
    };
  }
}
