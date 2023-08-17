import { Db, ObjectId, WithId } from "mongodb";
import { Operation } from "../Operation";
import PasswordUtils from "./PasswordUtils";
import FindByIdOperation from "../FindByIdOperation";
import IValidatorConstraints from "src/validator-constraints/validator-constraints.interface";
import constants from "src/models/constants";
import { User, UserRole, UserStatus } from "src/models/User";
import { Role } from "src/models/Authorization";
import { ConflictException } from "@nestjs/common";

interface IInput {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  roleId: ObjectId;
}

type IOutput = WithId<User & { token: string }>;

export default class RegisterUserOperation extends Operation<IInput, IOutput> {
  private passwordUtils: PasswordUtils;
  private findRoleByIdOperation: FindByIdOperation<Role> =
    new FindByIdOperation(this.dbConnection, "role");
  private findUserByIdOperation: FindByIdOperation<User> =
    new FindByIdOperation(this.dbConnection, "user");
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
      },
    };
    super(dbConnection, null, constraints);
    this.passwordUtils = new PasswordUtils();
  }
  async execute(data: IInput): Promise<IOutput> {
    const validationErrors = this.validate(data);
    if (validationErrors) {
      throw new ConflictException({
        entity: "user",
        errors: validationErrors,
      });
    }
    const { firstName, lastName, password, username, roleId } = data;
    const user = await this.dbConnection.collection("user").findOne({
      username,
    });
    if (user) {
      throw new ConflictException({
        error: "User having this username already exists.",
        username,
      });
    }
    const role = await this.findRoleByIdOperation.execute(roleId);
    if (!role.active) {
      throw new ConflictException({
        entity: "role",
        error: "Provided role is disabled.",
        roleId: role._id,
      });
    }
    const token = this.passwordUtils.generateToken();
    const { insertedId: createdUserId } = await this.dbConnection
      .collection<User>("user")
      .insertOne({
        firstName,
        lastName,
        username,
        status: UserStatus.active,
        passwords: [
          {
            value: this.passwordUtils.generatePasswordHash(password),
            token,
            active: true,
          },
        ],
      });
    await this.dbConnection.collection<UserRole>("userRole").insertOne({
      roleId: role._id,
      userId: createdUserId,
      active: true,
    });
    const dbUser = await this.findUserByIdOperation.execute(createdUserId);
    return {
      ...dbUser,
      token,
    };
  }
}
