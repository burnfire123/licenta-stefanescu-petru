import { User, UserDocument } from "../models/user";
import { ChangeUserPasswordDTO } from "../models/user/ChangeUserPasswordDTO";
import { LoginUserDTO } from "../models/user/LoginUserDTO";
import { RegisterUserDTO } from "../models/user/RegisterUserDTO";

export interface IUserService {
  register(data: RegisterUserDTO): Promise<User & { token: string }>;
  login(data: LoginUserDTO): Promise<{ token: string }>;
  changePassword(data: ChangeUserPasswordDTO): Promise<{ token: string }>;
  findUserByToken(token: string): Promise<UserDocument>;
}
