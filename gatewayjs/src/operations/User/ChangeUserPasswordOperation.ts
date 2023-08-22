import { Db, ObjectId } from "mongodb";
import { Operation } from "../Operation";
import FindUserPasswordOperation from "./FindUserPasswordOperation";
import FindByIdOperation from "../FindByIdOperation";
import PasswordUtils from "./PasswordUtils";
import IValidatorConstraints from "../../models/IValidatorConstraints";
import { User } from "../../models/User";
import constants from "../../models/constants";

interface IInput {
  username: string;
  oldPassword: string;
  newPassword: string;
}

type IOutput = { token: string };

export default class ChangeUserPasswordOperation extends Operation<
  IInput,
  IOutput
> {
  private findUserPasswordOperation: FindUserPasswordOperation =
    new FindUserPasswordOperation(this.dbConnection);
  private findUserByIdOperation: FindByIdOperation<User> =
    new FindByIdOperation(this.dbConnection, "user");
  private passwordUtils: PasswordUtils = new PasswordUtils();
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
  }
  async execute({
    username,
    oldPassword,
    newPassword,
  }: IInput): Promise<IOutput> {
    const { userId } = await this.findUserPasswordOperation.execute({
      username,
      password: oldPassword,
    });
    this.passwordUtils.validatePasswordString(oldPassword);
    this.passwordUtils.validatePasswordString(newPassword);
    const user = await this.findUserByIdOperation.execute(userId.toString());
    user.passwords = user.passwords.map((password) => ({
      ...password,
      active: false,
    }));
    const token = this.passwordUtils.generateToken();
    user.passwords.push({
      value: this.passwordUtils.generatePasswordHash(newPassword),
      active: true,
      token,
    });
    await this.dbConnection.collection<User>("user").updateOne(
      {
        _id: new ObjectId(user._id),
      },
      {
        $set: {
          passwords: user.passwords,
        },
      },
    );
    return { token };
  }
}
