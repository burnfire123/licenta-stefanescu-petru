import { User, ILoginData } from "../models/User";

export interface IRegisterData {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  roleId: string;
}

export interface IChangePasswordData {
  username: string;
  oldPassword: string;
  newPassword: string;
}

export interface IUserService {
  register(data: IRegisterData): Promise<User & { token: string }>;
  login(data: ILoginData): Promise<{ token: string }>;
  changePassword(data: IChangePasswordData): Promise<{ token: string }>;
  findUserByToken(token: string): Promise<User>;
}
