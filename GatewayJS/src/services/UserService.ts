import RegisterUserOperation from "./operations/User/RegisterUserOperation";
import LoginUserOperation from "./operations/User/LoginUserOperation";
import ChangeUserPasswordOperation from "./operations/User/ChangeUserPasswordOperation";
import { ILoginData, User } from "../models/User";
import { Db, ObjectId, WithId } from "mongodb";
import FindUserByTokenOperation from "./operations/User/FindUserByTokenOperation";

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
	// mapHTTPRoutes(app: Express): void {
	// 	app.post("/user.register", (req, res, next) => {
	// 		this.register(req.body).then((results) => res.send(results)).catch(next);
	// 	});
	// 	app.post("/user.login", (req, res, next) => {
	// 		this.login(req.body).then((results) => res.send(results)).catch(next);
	// 	});
	// 	app.patch("/user.password", (req, res, next) => {
	// 		this.changePassword(req.body).then((results) => res.send(results)).catch(
	// 			next,
	// 		);
	// 	});
	// }
}
