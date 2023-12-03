import RegisterUserOperation from "./operations/User/RegisterUserOperation";
import LoginUserOperation from "./operations/User/LoginUserOperation";
import ChangeUserPasswordOperation from "./operations/User/ChangeUserPasswordOperation";
import { ILoginData, User } from "../models/User";
import { Db, ObjectId, WithId } from "mongodb";
import FindUserByTokenOperation from "./operations/User/FindUserByTokenOperation";
import { Injectable } from "@nestjs/common";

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

@Injectable()
export class UserService implements IUserService {
	private registerUserOperation: RegisterUserOperation;
	private loginUserOperation: LoginUserOperation;
	private changeUserPasswordOperation: ChangeUserPasswordOperation;
	private findUserByTokenOperation: FindUserByTokenOperation;
	constructor(dbConnection: Db) {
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
