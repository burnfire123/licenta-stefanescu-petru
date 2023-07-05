import { PrismaClient, User, UserPassword } from "@prisma/client";
import { Express } from "express";
import RegisterUserOperation from "./operations/User/RegisterUserOperation";
import LoginUserOperation from "./operations/User/LoginUserOperation";
import ChangeUserPasswordOperation from "./operations/User/ChangeUserPasswordOperation";
import PasswordUtils from "./operations/User/PasswordUtils";

interface IRegisterData {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  roleId: string;
}

interface ILoginData {
  username: string;
  password: string;
}

interface IChangePasswordData {
  username: string;
  oldPassword: string;
  newPassword: string;
}

export interface IUserService {
  register(data: IRegisterData): Promise<User & { token: string }>;
  login(data: ILoginData): Promise<{ token: string }>;
  changePassword(data: IChangePasswordData): Promise<{ token: string }>;
}

export class UserService implements IUserService {
  private registerUserOperation: RegisterUserOperation;
  private loginUserOperation: LoginUserOperation;
  private changeUserPasswordOperation: ChangeUserPasswordOperation;
  constructor(dbConnection: PrismaClient) {
    this.registerUserOperation = new RegisterUserOperation(dbConnection);
    this.loginUserOperation = new LoginUserOperation(dbConnection);
    this.changeUserPasswordOperation = new ChangeUserPasswordOperation(dbConnection);
  }
  async register(data: IRegisterData): Promise<User & { token: string }> {
    return this.registerUserOperation.execute(data);
  }
  async login(data: ILoginData): Promise<{ token: string }> {
    return this.loginUserOperation.execute(data);
  }
  async changePassword(data: IChangePasswordData): Promise<{ token: string }> {
    return this.changeUserPasswordOperation.execute(data);
  }
  mapHTTPRoutes(app: Express): void {
    app.post("/user.register", (req, res, next) => {
      this.register(req.body).then((results) => res.send(results)).catch(next);
    });
    app.post("/user.login", (req, res, next) => {
      this.login(req.body).then((results) => res.send(results)).catch(next);
    });
    app.patch("/user.password", (req, res, next) => {
      this.changePassword(req.body).then((results) => res.send(results)).catch(
        next,
      );
    });
  }
}
