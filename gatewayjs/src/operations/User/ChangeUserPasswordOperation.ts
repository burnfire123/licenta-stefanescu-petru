import { Operation } from "../Operation";
import FindUserPasswordOperation from "./FindUserPasswordOperation";
import FindByIdOperation from "../FindByIdOperation";
import PasswordUtils from "./PasswordUtils";
import { User } from "../../models/User";
import { Model } from "mongoose";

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
    new FindUserPasswordOperation(this.userModel);
  private findUserByIdOperation: FindByIdOperation<User> =
    new FindByIdOperation(this.userModel);
  private passwordUtils: PasswordUtils = new PasswordUtils();
  constructor(private readonly userModel: Model<User>) {
    super();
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
    const user = await this.findUserByIdOperation.execute(userId);
    // TODO: optimize this so that it uses mongo to add the new password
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
    await this.userModel.updateOne(
      {
        id: user.id,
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
