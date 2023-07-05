import { PrismaClient, User, UserPassword } from "@prisma/client";
import constants from "../../../models/constants";
import ValidationError from "../../../models/errors/ValidationError";
import IValidatorConstraints from "../../../models/IValidatorConstraints";
import { Operation } from "../Operation";
import PasswordUtils from "./PasswordUtils";
import bcrypt from "bcrypt";

interface IInput {
  username: string;
  password: string;
}

type IOutput = { token: string };

export default class LoginUserOperation extends Operation<IInput, IOutput> {
  private passwordUtils: PasswordUtils;
  constructor(dbConnection: PrismaClient) {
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
