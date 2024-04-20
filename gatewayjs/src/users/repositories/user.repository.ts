import { RegisterUserDto } from "../dto/register-user";
import { IUserRepository } from "./interfaces/user.repository.interface";
import { UserStatus } from "../entities/user-status.entity";
import PasswordUtils from "../helpers/PasswordUtils";
import { Inject, Injectable } from "@nestjs/common";
import { UserPassword } from "../entities/user-password.entity";
import { DatabaseService } from "../../database/database.service";
import { User } from "../entities/user.entity";

@Injectable()
export class UserRepository implements IUserRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) { }
	async findUserByToken(token: string): Promise<User> {
		const result = await this.databaseService.user.findFirst({
			where: {
				passwords: {
					some: {
						active: true,
						token,
					}
				}
			},
			include: {
				learners: true,
				passwords: true,
				roleAssignments: true,
			}
		});
		return result;
	}
	async findUserActivePasswordByUsername(username: string): Promise<UserPassword & { userId: string }> {
		const result = await this.databaseService.userPassword.findFirst({
			select: {
				User: true,
				active: true,
				token: true,
				value: true,
				id: true,
			},
			where: {
				User: {
					username,
					status: UserStatus.active,
				},
				active: true,
			}
		});
		return result && {
			id: result.id,
			active: result.active,
			token: result.token,
			value: result.value,
			userId: result.User.id,
		};
	}
	async addNewPasswordToUserAndReturnToken(userId: string, password: string): Promise<string> {
		const token = PasswordUtils.generateToken();
		await this.databaseService.userPassword.create({
			data: {
				active: true,
				token,
				value: PasswordUtils.generatePasswordHash(password),
				userId,
			}
		});
		return token;
	}
	async deactivateAllUserPasswords(userId: string): Promise<void> {
		await this.databaseService.userPassword.updateMany({
			where: {
				userId,
			},
			data: {
				active: false,
			}
		});
	}
	async findByUsername(username: string): Promise<User> {
		const result = await this.databaseService.user.findFirst({
			where: {
				username
			},
			include: {
				learners: true,
				passwords: true,
				roleAssignments: true,
			}
		});
		return result;
	}
	async findById(id: string): Promise<User> {
		const result = await this.databaseService.user.findFirst({
			where: {
				id
			},
			include: {
				learners: true,
				passwords: true,
				roleAssignments: true,
			}
		});
		return result;
	}
	async create(data: RegisterUserDto): Promise<User> {
		const { firstName, lastName, username, password, status } = data;
		const result = await this.databaseService.user.create({
			data: {
				firstName,
				lastName,
				username,
				status
			},
			include: {
				learners: true,
				passwords: true,
				roleAssignments: true,
			}
		});
		await this.addNewPasswordToUserAndReturnToken(result.id, password);
		return this.findById(result.id);
	}

}