import { PrismaClient, User, UserPassword } from "@prisma/client";
import bcrypt from "bcrypt";
import crypto from "crypto";
import PasswordValidator from "password-validator";
import constants from "../../../models/constants";
import ValidationError from "../../../models/errors/ValidationError";

interface ILoginData {
  username: string;
  password: string;
}

export default class PasswordUtils {
  passwordValidationSchema = new PasswordValidator().min(
    constants.MIN_PASSWORD_LENGTH,
  ).digits().letters();
  constructor(private dbConnection: PrismaClient) {
  }
  generateToken() {
    return crypto.randomBytes(128).toString("hex");
  }
  generatePasswordHash(password: string) {
    return bcrypt.hashSync(password, 10);
  }
  async findUserByToken(token: string): Promise<{ user: User }> {
    if (!token) {
      throw new ValidationError("", "NO_TOKEN_PROVIDED", "No token provided.");
    }
    return this.dbConnection.userPassword.findFirst({
      where: {
        AND: [
          {
            active: true,
          },
          {
            token,
          },
        ],
      },
      select: {
        user: true,
      },
    });
  }
  async searchUserPassword(data: ILoginData): Promise<UserPassword> {
    const loginError = new ValidationError("", "LOGIN_ERROR");
    const { username, password } = data;
    if (!username || !password) {
      throw loginError;
    }
    const user = await this.dbConnection.user.findUnique({
      where: {
        username,
      },
    });
    if (!user) {
      throw loginError;
    }
    const currentPassword = await this.dbConnection.userPassword.findFirst({
      where: {
        AND: [
          {
            active: true,
          },
          {
            user,
          },
        ],
      },
    });
    if (!bcrypt.compareSync(password, currentPassword.value)) {
      throw loginError;
    }
    return currentPassword;
  }
  async renewUserPassword(plainTextPassword: string, userId: string) {
    if (!this.passwordValidationSchema.validate(plainTextPassword)) {
      throw new ValidationError("", "PASSWORD_ERROR");
    }
    await this.dbConnection.userPassword.updateMany({
      data: {
        active: false,
      },
      where: {
        userId,
      },
    });
    return this.dbConnection.userPassword.create({
      data: {
        value: this.generatePasswordHash(plainTextPassword),
        token: this.generateToken(),
        active: true,
        userId: userId,
      },
    });
  }
  validatePasswordString(password: string) {
    if (!this.passwordValidationSchema.validate(password)) {
      throw new ValidationError("", "PASSWORD_ERROR");
    }
  }
}
