import { Inject, Injectable } from "@nestjs/common";
import { RoleRepository } from "../../roles/repositories/role.repository";
import { UserRoleRepository } from "../../user-roles/repositories/user-role.repository";
import { IRoleRepository } from "../../roles/repositories/interfaces/role.repository.interface";
import { IUserRoleRepository } from "../../user-roles/repositories/interfaces/user-role.repository.interface";
import { ChangeUserPasswordDto } from "../dto/change-user-password";
import { LoginUserDto } from "../dto/login-user";
import { RegisterUserDto } from "../dto/register-user";
import ChangeUserPasswordOperation from "../operations/change-user-password.operation";
import FindUserByTokenOperation from "../operations/find-user-by-token.operation";
import LoginUserOperation from "../operations/login-user.operation";
import RegisterUserOperation from "../operations/register-user.operation";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";
import { UserRepository } from "../repositories/user.repository";
import { IUserService } from "./user.service.interface";
import { User } from "../entities/user.entity";
import { changeUserPasswordJoiSchema } from "../schemas/joi/change-user-password.joi.schema";
import FindUserRolesPermissionsOperation from "../operations/FindUserRolesPermissionsOperation";

@Injectable()
export class UsersService implements IUserService {
	private registerUserOperation: RegisterUserOperation;
	private loginUserOperation: LoginUserOperation;
	private changeUserPasswordOperation: ChangeUserPasswordOperation;
	private findUserByTokenOperation: FindUserByTokenOperation;
	private readonly findUserRolesPermissionsOperation: FindUserRolesPermissionsOperation;
	constructor(
		@Inject(UserRepository)
		userRepository: IUserRepository,
		@Inject(RoleRepository)
		roleRepository: IRoleRepository,
		@Inject(UserRoleRepository)
		userRoleRepository: IUserRoleRepository,
	) {
		this.registerUserOperation = new RegisterUserOperation(
			userRepository,
			roleRepository,
			userRoleRepository,
		);
		this.loginUserOperation = new LoginUserOperation(userRepository);
		this.changeUserPasswordOperation = new ChangeUserPasswordOperation(userRepository, changeUserPasswordJoiSchema);
		this.findUserByTokenOperation = new FindUserByTokenOperation(userRepository);
		this.findUserRolesPermissionsOperation = new FindUserRolesPermissionsOperation(userRoleRepository);
	}
	async findUserByToken(token: string): Promise<Omit<User, "passwords"> & { roles: string[], permissions: string[] }> {
		const result = await this.findUserByTokenOperation.execute(token);
		const authData = await this.findUserRolesPermissionsOperation.execute(result.id);
		return {
			firstName: result.firstName,
			id: result.id,
			lastName: result.lastName,
			learners: result.learners,
			roleAssignments: result.roleAssignments,
			status: result.status,
			username: result.username,
			roles: Array.from(authData.roles.values()),
			permissions: Array.from(authData.permissions.values()),
		};
	}
	register(data: RegisterUserDto): Promise<Omit<User, "passwords"> & { token: string }> {
		return this.registerUserOperation.execute(data);
	}
	async login(data: LoginUserDto): Promise<{ token: string }> {
		return this.loginUserOperation.execute(data);
	}
	async changePassword(
		data: ChangeUserPasswordDto,
	): Promise<{ token: string }> {
		return this.changeUserPasswordOperation.execute(data);
	}
}
