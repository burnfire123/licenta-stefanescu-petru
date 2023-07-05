import { PrismaClient, User, UserPassword } from "@prisma/client";
import constants from "../../../models/constants";
import ValidationError from "../../../models/errors/ValidationError";
import IValidatorConstraints from "../../../models/IValidatorConstraints";
import { Operation } from "../Operation";
import PasswordUtils from "./PasswordUtils";
import bcrypt from "bcrypt";

interface IInput {
  username: string;
  oldPassword: string;
  newPassword: string;
}

type IOutput = { token: string };

export default class ChangeUserPasswordOperation extends Operation<IInput, IOutput> {
  private passwordUtils: PasswordUtils;
  constructor(dbConnection: PrismaClient) {
    const constraints: IValidatorConstraints = {
      firstName: {
        presence: true,
        length: {
          maximum: constants.MAX_NAME_LENGTH,
        },
        type: "string",
      },
      lastName: {
        presence: true,
        length: {
          maximum: constants.MAX_NAME_LENGTH,
        },
        type: "string",
      },
      username: {
        presence: true,
        length: {
          minimum: constants.MIN_USERNAME_LENGTH,
        },
        format: {
          pattern: `^[a-zA-Z0-9]{${constants.MIN_USERNAME_LENGTH},}$`,
        },
        type: "string",
      },
      roleId: {
        presence: true,
        type: "string",
      },
    };
    super(dbConnection, null, constraints);
    this.passwordUtils = new PasswordUtils(dbConnection);
  }
  async execute({ username, oldPassword, newPassword}: IInput): Promise<IOutput> {
    const currentPassword = await this.passwordUtils.searchUserPassword({
      username: username,
      password: oldPassword
    });
    const { token } = await this.passwordUtils.renewUserPassword(
      newPassword,
      currentPassword.userId,
    );
    return { token };
  }
}
