import { PrismaClient, User } from "@prisma/client";
import constants from "../../../models/constants";
import NotFoundError from "../../../models/errors/NotFoundError";
import UserExistsError from "../../../models/errors/UserExistsError";
import ValidationError from "../../../models/errors/ValidationError";
import IValidatorConstraints from "../../../models/IValidatorConstraints";
import { Operation } from "../Operation";
import PasswordUtils from "./PasswordUtils";

interface IInput {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  roleId: string;
}

type IOutput = User & { token: string };

export default class RegisterUserOperation extends Operation<IInput, IOutput> {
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
  async execute(data: IInput): Promise<IOutput> {
    const validationErrors = this.validate(data);
    if (validationErrors) {
      throw new ValidationError("user", "", validationErrors);
    }
    const { firstName, lastName, password, username, roleId } = data;
    const user = await this.dbConnection.user.findUnique({
      where: {
        username,
      },
    });
    if (user) {
      throw new UserExistsError({ username });
    }
    const role = await this.dbConnection.role.findUnique({
      where: {
        id: roleId,
      },
    });
    if (!role) {
      throw new NotFoundError("role", { id: roleId });
    }
    const createdUser = await this.dbConnection.user.create({
      data: {
        firstName,
        lastName,
        username,
        status: "active",
      },
    });
    const createdUserPassword = await this.dbConnection.userPassword.create({
      data: {
        value: this.passwordUtils.generatePasswordHash(password),
        token: this.passwordUtils.generateToken(),
        active: true,
        userId: createdUser.id,
      },
    });
    await this.dbConnection.userRole.create({
      data: {
        active: true,
        userId: createdUser.id,
        roleId,
      },
    });
    return {
      ...createdUser,
      token: createdUserPassword.token,
    };
  }
}
