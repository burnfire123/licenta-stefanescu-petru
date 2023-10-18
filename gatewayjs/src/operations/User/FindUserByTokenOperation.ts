import { ConflictException, NotFoundException } from "@nestjs/common";
import { Model } from "mongoose";
import { User } from "../../models/User";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

type IInput = string;
type IOutput = User;

export default class FindUserByTokenOperation extends Operation<
  IInput,
  IOutput
> {
  private findUserByIdOperation: FindByIdOperation<User> =
    new FindByIdOperation(this.userModel);
  constructor(private userModel: Model<User>) {
    super();
  }
  async execute(data: string): Promise<User> {
    if (!data) {
      throw new ConflictException({
        entity: "user",
        error: "No token provided",
      });
    }
    const results = await this.userModel.findOne<User>({
      passwords: {
        $elemMatch: {
          active: true,
          token: data,
        },
      },
    });
    if (!results) {
      throw new NotFoundException({
        entity: "user",
        token: data,
      });
    }
    const { id: userId } = results;
    return this.findUserByIdOperation.execute(userId);
  }
}
