import { Operation } from "../Operation";
import FindUserPasswordOperation from "./FindUserPasswordOperation";
import FindByIdOperation from "../FindByIdOperation";
import PasswordUtils from "./PasswordUtils";
import { Model } from "mongoose";
import { User } from "src/src/models/user";
import { IsNotEmpty, IsString } from "class-validator";

class IInput {
  @IsString()
  @IsNotEmpty()
  username: string;
  @IsString()
  @IsNotEmpty()
  oldPassword: string;
  @IsString()
  @IsNotEmpty()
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
    const token = this.passwordUtils.generateToken();
    await user.updateOne({
      $set: {
        passwords: {
          active: false,
        },
      },
    });
    await user.updateOne({
      $addToSet: {
        passwords: {
          active: true,
          token,
          value: this.passwordUtils.generatePasswordHash(newPassword),
        },
      },
    });
    return { token };
  }
}
