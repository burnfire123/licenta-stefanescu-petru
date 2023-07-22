import { Db, ObjectId } from "mongodb";
import constants from "../../../models/constants";
import NotFoundError from "../../../models/errors/NotFoundError";
import UserExistsError from "../../../models/errors/UserExistsError";
import ValidationError from "../../../models/errors/ValidationError";
import IValidatorConstraints from "../../../models/IValidatorConstraints";
import { User } from "../../../models/User";
import { Operation } from "../Operation";
import PasswordUtils from "./PasswordUtils";
import { UserPassword } from "../../../models/User";
import { Role } from "../../../models/Authorization";

interface IInput {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  roleId: ObjectId;
}

type IOutput = User & { token: string };

export default class RegisterUserOperation extends Operation<IInput, IOutput> {
  private passwordUtils: PasswordUtils;
  constructor(dbConnection: Db) {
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
    const user = await this.dbConnection.collection("user").findOne({
      where: {
        username,
      },
    });
    if (user) {
      throw new UserExistsError({ username });
    }
    const role = await this.dbConnection.collection<Role>("role").findOne({
        _id: new ObjectId(roleId),
    });
    if (!role) {
      throw new NotFoundError("role", { id: roleId });
    }
    const { insertedId: createdUserId } = await this.dbConnection.collection("user").insertOne({
        firstName,
        lastName,
        username,
        status: "active",
    });
    const createdUser = await this.dbConnection.collection("user").findOne<User>({
      _id: createdUserId
    });
    const { insertedId: createdUserPasswordId } = await this.dbConnection.collection("userPassword").insertOne({
        value: this.passwordUtils.generatePasswordHash(password),
        token: this.passwordUtils.generateToken(),
        active: true,
        userId: createdUserId,
    });
    const { token } = await this.dbConnection.collection("userPassword").findOne<UserPassword>({
      _id: createdUserPasswordId
    });
    await this.dbConnection.collection("userRole").insertOne({
        active: true,
        userId: createdUserId,
        roleId: role._id,
    });
    return {
      ...createdUser,
      token,
    };
  }
}
