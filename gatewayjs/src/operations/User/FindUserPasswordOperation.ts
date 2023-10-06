import { Operation } from "../Operation";
import bcrypt from "bcrypt";
import { ILoginData, User, UserPassword } from "../../models/User";
import { ConflictException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

type IInput = ILoginData;
type IOutput = UserPassword & { userId: string };

export default class FindUserPasswordOperation extends Operation<
  IInput,
  IOutput
> {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {
    super();
  }
  async execute(data: IInput): Promise<IOutput> {
    const { username, password } = data;
    const loginError = new ConflictException({
      error: "LOGIN_ERROR",
    });
    const results = await this.userModel
      .findOne({
        username,
        status: "active",
        passwords: {
          $elemMatch: {
            active: true,
          },
        },
      })
      .exec();
    if (!results) {
      throw loginError;
    }
    const { id: userId } = results;
    const passwordResult = results.passwords.at(-1);
    if (!bcrypt.compareSync(password, passwordResult.value)) {
      throw loginError;
    }
    return {
      ...passwordResult,
      userId,
    };
  }
}
