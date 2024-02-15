import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Role } from "../models/authorization/role";
import { User, UserDocument } from "../models/user";
import { ChangeUserPasswordDTO } from "../models/user/ChangeUserPasswordDTO";
import { LoginUserDTO } from "../models/user/LoginUserDTO";
import { RegisterUserDTO } from "../models/user/RegisterUserDTO";
import { UserRole } from "../models/userrole";
import ChangeUserPasswordOperation from "../operations/User/ChangeUserPasswordOperation";
import FindUserByTokenOperation from "../operations/User/FindUserByTokenOperation";
import LoginUserOperation from "../operations/User/LoginUserOperation";
import RegisterUserOperation from "../operations/User/RegisterUserOperation";
import {
  IUserService,
} from "./user.interface";

@Injectable()
export class UserService implements IUserService {
  private registerUserOperation: RegisterUserOperation;
  private loginUserOperation: LoginUserOperation;
  private changeUserPasswordOperation: ChangeUserPasswordOperation;
  private findUserByTokenOperation: FindUserByTokenOperation;
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    @InjectModel(Role.name) private readonly roleModel: Model<Role>,
    @InjectModel(UserRole.name) private readonly userRoleModel: Model<UserRole>,
  ) {
    this.registerUserOperation = new RegisterUserOperation(
      this.userModel,
      this.roleModel,
      this.userRoleModel,
    );
    this.loginUserOperation = new LoginUserOperation(this.userModel);
    this.changeUserPasswordOperation = new ChangeUserPasswordOperation(
      this.userModel,
    );
    this.findUserByTokenOperation = new FindUserByTokenOperation(
      this.userModel,
    );
  }
  findUserByToken(token: string): Promise<UserDocument> {
    return this.findUserByTokenOperation.execute(token);
  }
  async register(data: RegisterUserDTO): Promise<User & { token: string }> {
    return this.registerUserOperation.execute(data);
  }
  async login(data: LoginUserDTO): Promise<{ token: string }> {
    return this.loginUserOperation.execute(data);
  }
  async changePassword(data: ChangeUserPasswordDTO): Promise<{ token: string }> {
    return this.changeUserPasswordOperation.execute(data);
  }
}
