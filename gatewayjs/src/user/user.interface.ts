import { ObjectId, WithId } from "mongodb";
import { User, ILoginData } from "src/models/User";

export interface IRegisterData {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  roleId: ObjectId;
}

export interface IChangePasswordData {
  username: string;
  oldPassword: string;
  newPassword: string;
}

export interface IUserService {
  register(data: IRegisterData): Promise<WithId<User & { token: string }>>;
  login(data: ILoginData): Promise<{ token: string }>;
  changePassword(data: IChangePasswordData): Promise<{ token: string }>;
  findUserByToken(token: string): Promise<User>;
}
