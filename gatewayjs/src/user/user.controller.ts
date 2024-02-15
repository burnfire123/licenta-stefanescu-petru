import {
  Body,
  Controller,
  Get,
  Headers,
  Inject,
  Patch,
  Post,
} from "@nestjs/common";
import { User } from "../models/user";
import { ChangeUserPasswordDTO } from "../models/user/ChangeUserPasswordDTO";
import { LoginUserDTO } from "../models/user/LoginUserDTO";
import { RegisterUserDTO } from "../models/user/RegisterUserDTO";
import {
  IUserService,
} from "./user.interface";
import { UserService } from "./user.service";

export interface IUserController {
  register(data: RegisterUserDTO): Promise<User & { token: string }>;
  login(data: LoginUserDTO): Promise<{ token: string }>;
  changePassword(data: ChangeUserPasswordDTO): Promise<{ token: string }>;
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
  register(data: RegisterUserDTO): Promise<User & { token: string }> {
    return this.service.register(data);
  }
  @Post("login")
  login(@Body() data: LoginUserDTO): Promise<{ token: string }> {
    return this.service.login(data);
  }
  @Patch("changePassword")
  changePassword(data: ChangeUserPasswordDTO): Promise<{ token: string }> {
    return this.service.changePassword(data);
  }
}
