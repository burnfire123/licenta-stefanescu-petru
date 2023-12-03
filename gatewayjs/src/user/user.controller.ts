import { Body, Controller, Inject, Patch, Post } from "@nestjs/common";
import { User, ILoginData } from "../models/User";
import {
  IChangePasswordData,
  IRegisterData,
  IUserService,
} from "./user.interface";
import { UserService } from "./user.service";

@Controller("user")
export class UserController implements IUserService {
  constructor(@Inject(UserService) private service: IUserService) {}
  findUserByToken(): Promise<User> {
    throw new Error("Method not implemented.");
  }
  @Post("register")
  register(data: IRegisterData): Promise<User & { token: string }> {
    return this.service.register(data);
  }
  @Post("login")
  login(@Body() data: ILoginData): Promise<{ token: string }> {
    return this.service.login(data);
  }
  @Patch("changePassword")
  changePassword(data: IChangePasswordData): Promise<{ token: string }> {
    return this.service.changePassword(data);
  }
}
