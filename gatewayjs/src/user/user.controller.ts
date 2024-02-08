import {
  Body,
  Controller,
  Get,
  Headers,
  Inject,
  Patch,
  Post,
} from "@nestjs/common";
import { User, ILoginData } from "../models/User";
import {
  IChangePasswordData,
  IRegisterData,
  IUserService,
} from "./user.interface";
import { UserService } from "./user.service";

export interface IUserController {
  register(data: IRegisterData): Promise<User & { token: string }>;
  login(data: ILoginData): Promise<{ token: string }>;
  changePassword(data: IChangePasswordData): Promise<{ token: string }>;
  getCurrentUser(token: string): Promise<User>;
}

@Controller("user")
export class UserController implements IUserController {
  constructor(@Inject(UserService) private service: IUserService) {}
  @Get("currentUser")
  async getCurrentUser(@Headers("Authorization") token: string): Promise<User> {
    const result = (
      await this.service.findUserByToken(token.substring("Bearer ".length))
    ).toObject();
    delete result.passwords;
    return result;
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
