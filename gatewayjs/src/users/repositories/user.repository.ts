import { InjectModel } from "@nestjs/mongoose";
import { RegisterUserDto } from "../dto/register-user";
import { User } from "../entities/user.entity";
import { IUserRepository } from "./interfaces/user.repository.interface";
import { Document, Model, Types } from "mongoose";
import { UserStatus } from "../entities/user-status.entity";
import PasswordUtils from "../helpers/PasswordUtils";
import { Injectable, NotFoundException } from "@nestjs/common";
import { IMongoRepository } from "../../generics/repositories/interfaces/mongo.repository.interface";
import { UserPassword } from "../entities/user-password.entity";

@Injectable()
export class UserRepository implements IUserRepository, IMongoRepository<User> {
	constructor(@InjectModel(User.name) private model: Model<User>) { }
	async findUserByToken(token: string): Promise<User> {
		const result = await this.model.findOne({
			passwords: {
				$elemMatch: {
					active: true,
					token,
				},
			},
		});
		return this.getEntityFromDocument(result);
	}
	async findUserActivePasswordByUsername(username: string): Promise<UserPassword & { userId: string }> {
		const result = await this.model.findOne({
			username,
			status: UserStatus.active,
			passwords: {
				$elemMatch: {
					active: true,
				},
			},
		});
		const userPassword = result.passwords.at(-1);
		return {
			active: userPassword.active,
			token: userPassword.token,
			value: userPassword.value,
			userId: result.id,
		};
	}
	async addNewPasswordToUserAndReturnToken(userId: string, password: string): Promise<string> {
		const token = PasswordUtils.generateToken();
		await this.model.findByIdAndUpdate(userId, {
			$addToSet: {
				passwords: {
					active: true,
					token,
					value: PasswordUtils.generatePasswordHash(password),
				},
			},
		});
		return token;
	}
	async deactivateAllUserPasswords(userId: string): Promise<void> {
		await this.model.updateOne({
			id: userId,
		}, {
			$set: {
				passwords: {
					active: false,
				}
			}
		});
	}
	async findByUsername(username: string): Promise<User> {
		const result = await this.model.findOne({
			username,
		});
		return this.getEntityFromDocument(result);
	}
	getEntityFromDocument(document: Document<unknown, {}, User> & User & { _id: Types.ObjectId; }): User {
		return {
			id: document.id,
			crawlers: document.crawlers,
			firstName: document.firstName,
			lastName: document.lastName,
			learners: document.learners,
			passwords: document.passwords,
			roleAssignments: document.roleAssignments,
			status: document.status,
			username: document.username,
		}
	}
	async findById(id: string): Promise<User> {
		if (!id) {
			throw new NotFoundException({
				id,
			});
		}
		const result = await this.model.findById(id);
		if (!result) {
			throw new NotFoundException({
				id,
			});
		}
		return this.getEntityFromDocument(result);
	}
	async create(data: RegisterUserDto): Promise<User> {
		const { firstName, lastName, username, password } = data;
		const result = await this.model.create({
			firstName,
			lastName,
			username,
			status: UserStatus.active,
			passwords: [
				{
					value: PasswordUtils.generatePasswordHash(password),
					token: PasswordUtils.generateToken(),
					active: true,
				},
			],
		});
		return this.getEntityFromDocument(result);
	}

}