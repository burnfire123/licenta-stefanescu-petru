import { User, UserPassword } from "@prisma/client";
import { EntityName, IService, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { Express } from "express";
import constants from "../models/constants";
import bcrypt from "bcrypt";
import crypto from "crypto";
import PasswordValidator from "password-validator";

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

export interface IUserService extends IService<User> {
    register(data: IRegisterData): Promise<User & { token: string }>;
}

export class UserService extends Service<User> implements IUserService {
    async register(data: IRegisterData): Promise<User & { token: string }> {
        const validationErrors = this.customValidation(data, {
            firstName: {
                presence: true,
                length: {
                    maximum: constants.MAX_NAME_LENGTH,
                },
                type: "string"
            },
            lastName: {
                presence: true,
                length: {
                    maximum: constants.MAX_NAME_LENGTH,
                },
                type: "string"
            },
            username: {
                presence: true,
                length: {
                    minimum: constants.MIN_USERNAME_LENGTH,
                },
                format: {
                    pattern: `^[a-zA-Z0-9]{${constants.MIN_USERNAME_LENGTH},}$`,
                },
                type: "string"
            },
            roleId: {
                presence: true,
                type: "string"
            }
        });
        if (validationErrors) {
            throw new Error(
                `Validation Error(${this.entityName}): ${JSON.stringify(validationErrors)
                }`,
            );
        }
        const { firstName, lastName, password, username, roleId } = data;
        const user = await this.dbConnection.user.findUnique({
            where: {
                username
            }
        });
        if (user) {
            throw new Error(`User having username ${username} already exists.`);
        }
        const role = await this.dbConnection.role.findUnique({
            where: {
                id: roleId
            }
        });
        if (!role) {
            throw new Error(`Role having id ${roleId} doesn't exist.`);
        }
        const createdUser = await this.dbConnection.user.create({
            data: {
                firstName,
                lastName,
                username,
                status: "active",
            }
        });
        const createdUserPassword = await this.dbConnection.userPassword.create({
            data: {
                value: this.generatePasswordHash(password),
                token: this.generateToken(),
                active: true,
                userId: createdUser.id
            }
        });
        await this.dbConnection.userRole.create({
            data: {
                active: true,
                userId: createdUser.id,
                roleId
            }
        });
        return {
            ...createdUser,
            token: createdUserPassword.token
        };
    }
    async _validatePassword(data: ILoginData): Promise<UserPassword> {
        const loginError = new Error("Login error");
        const { username, password } = data;
        if (!username || !password) { 
            throw loginError;
        }
        const user = await this.dbConnection.user.findUnique({
            where: {
                username
            }
        });
        if (!user) {
            throw loginError;
        }
        const currentPassword = await this.dbConnection.userPassword.findFirst({
            where: {
                AND: [
                    {
                        active: true
                    },
                    {
                        user
                    }
                ]
            }
        });
        if (!bcrypt.compareSync(password, currentPassword.value)) {
            throw loginError;
        }
        return currentPassword;
    }
    async _generateUserPassword(plainTextPassword: string, userId: string) {
        if (!this.passwordValidationSchema.validate(plainTextPassword)) {
            throw new Error("Provided password isn't valid.");
        }
        await this.dbConnection.userPassword.updateMany({
            data: {
                active: false
            },
            where: {
                userId
            }
        });
        return this.dbConnection.userPassword.create({
            data: {
                value: this.generatePasswordHash(plainTextPassword),
                token: this.generateToken(),
                active: true,
                userId: userId
            }
        });
    }
    async login(data: ILoginData): Promise<{ token: string }> {
        const currentPassword = await this._validatePassword(data);
        return {
            token: currentPassword.token
        };
    }
    async changePassword(data: IChangePasswordData): Promise<{ token: string }> {
        const { username, oldPassword: password, newPassword } = data;
        const currentPassword = await this._validatePassword({
            username,
            password
        });
        const { token } = await this._generateUserPassword(newPassword, currentPassword.userId);
        return { token };
    }
    generateToken() {
        return crypto.randomBytes(128).toString('hex');
    }
    generatePasswordHash(password: string) {
        return bcrypt.hashSync(password, 10);
    }
    entityName: EntityName = "user";
    constraints: IValidatorConstraints = {};
    includedChildren: { [key: string]: boolean } = {};
    passwordValidationSchema = new PasswordValidator().min(constants.MIN_PASSWORD_LENGTH).digits().letters();
    mapHTTPRoutes(app: Express): void {
        app.post('/user.register', (req, res, next) => {
            this.register(req.body).then(results => res.send(results)).catch(next);
        });
        app.post('/user.login', (req, res, next) => {
            this.login(req.body).then(results => res.send(results)).catch(next);
        });
        app.patch('/user.password', (req, res, next) => {
            this.changePassword(req.body).then(results => res.send(results)).catch(next);
        });
    }
}
