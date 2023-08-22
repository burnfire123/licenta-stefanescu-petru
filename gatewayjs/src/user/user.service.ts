import { Inject, Injectable } from "@nestjs/common";
import { Db } from "mongodb";
import { User, ILoginData } from "../models/User";
import { WithId } from "../models/WithId";
import ChangeUserPasswordOperation from "../operations/User/ChangeUserPasswordOperation";
import FindUserByTokenOperation from "../operations/User/FindUserByTokenOperation";
import LoginUserOperation from "../operations/User/LoginUserOperation";
import RegisterUserOperation from "../operations/User/RegisterUserOperation";
import {
  IUserService,
  IRegisterData,
  IChangePasswordData,
} from "./user.interface";

@Injectable()
export class UserService implements IUserService {
  private registerUserOperation: RegisterUserOperation;
  private loginUserOperation: LoginUserOperation;
  private changeUserPasswordOperation: ChangeUserPasswordOperation;
  private findUserByTokenOperation: FindUserByTokenOperation;
  constructor(@Inject("dbConnection") dbConnection: Db) {
    this.registerUserOperation = new RegisterUserOperation(dbConnection);
    this.loginUserOperation = new LoginUserOperation(dbConnection);
    this.changeUserPasswordOperation = new ChangeUserPasswordOperation(
      dbConnection,
    );
    this.findUserByTokenOperation = new FindUserByTokenOperation(dbConnection);
  }
  findUserByToken(token: string): Promise<User> {
    return this.findUserByTokenOperation.execute(token);
  }
  async register(
    data: IRegisterData,
  ): Promise<WithId<User & { token: string }>> {
    return this.registerUserOperation.execute(data);
  }
  async login(data: ILoginData): Promise<{ token: string }> {
    return this.loginUserOperation.execute(data);
  }
  async changePassword(data: IChangePasswordData): Promise<{ token: string }> {
    return this.changeUserPasswordOperation.execute(data);
  }
}
