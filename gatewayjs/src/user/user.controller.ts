import { Controller, Inject, Patch, Post } from "@nestjs/common";
import { User, ILoginData } from "../models/User";
import { WithId } from "../models/WithId";
import {
  IChangePasswordData,
  IRegisterData,
  IUserService,
} from "./user.interface";
import { UserService } from "./user.service";

@Controller("user")
export class UserController implements IUserService {
  constructor(@Inject(UserService) private service: IUserService) {}
  @Post("register")
  register(data: IRegisterData): Promise<WithId<User & { token: string }>> {
    return this.service.register(data);
  }
  @Post("login")
  login(data: ILoginData): Promise<{ token: string }> {
    return this.service.login(data);
  }
  @Patch("changePassword")
  changePassword(data: IChangePasswordData): Promise<{ token: string }> {
    return this.service.changePassword(data);
  }
  findUserByToken(token: string): Promise<User> {
    return this.service.findUserByToken(token);
  }
}
