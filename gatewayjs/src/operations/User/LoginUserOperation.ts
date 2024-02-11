import { IsNotEmpty, IsString } from "class-validator";
import { Model } from "mongoose";
import { User } from "src/src/models/user";
import { Operation } from "../Operation";
import FindUserPasswordOperation from "./FindUserPasswordOperation";

class IInput {
  @IsString()
  @IsNotEmpty()
  username: string;
  @IsString()
  @IsNotEmpty()
  password: string;
}

type IOutput = { token: string };

export default class LoginUserOperation extends Operation<IInput, IOutput> {
  private findUserPasswordOperation: FindUserPasswordOperation =
    new FindUserPasswordOperation(this.userModel);
  constructor(private readonly userModel: Model<User>) {
    super();
  }
  async execute(data: IInput): Promise<IOutput> {
    const currentPassword = await this.findUserPasswordOperation.execute(data);
    return {
      token: currentPassword.token,
    };
  }
}
