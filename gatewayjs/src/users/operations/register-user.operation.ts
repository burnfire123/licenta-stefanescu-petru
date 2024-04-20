import PasswordUtils from "../helpers/PasswordUtils";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { ConflictException } from "@nestjs/common";
import { RegisterUserDto } from "../dto/register-user";
import { Operation } from "../../generics/operations/operation";
import { Role } from "../../roles/entities/role.entity";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";
import { IRoleRepository } from "../../roles/repositories/interfaces/role.repository.interface";
import { IUserRoleRepository } from "../../user-roles/repositories/interfaces/user-role.repository.interface";
import { User } from "../entities/user.entity";

type IInput = RegisterUserDto;

type IOutput = Omit<User, "passwords"> & { token: string };

export default class RegisterUserOperation extends Operation<IInput, IOutput> {
	private findRoleByIdOperation: FindByIdOperation<Role> =
		new FindByIdOperation(this.roleRepository);
	private findUserByIdOperation: FindByIdOperation<User> =
		new FindByIdOperation(this.userRepository);
	constructor(
		private readonly userRepository: IUserRepository,
		private readonly roleRepository: IRoleRepository,
		private readonly userRoleRepository: IUserRoleRepository,
	) {
		super();
	}
	async execute(data: IInput): Promise<IOutput> {
		const { firstName, lastName, password, username, roleId } = data;
		const user = await this.userRepository.findByUsername(username);
		if (user) {
			throw new ConflictException({
				error: "User having this username already exists.",
				username,
			});
		}
		const role = await this.findRoleByIdOperation.execute(roleId);
		if (!role.active) {
			throw new ConflictException({
				entity: "role",
				error: "Provided role is disabled.",
				roleId: role.id,
			});
		}
		const token = PasswordUtils.generateToken();
		const { id: createdUserId } = await this.userRepository.create({
			firstName,
			lastName,
			username,
			password,
			roleId: ""
		});
		await this.userRoleRepository.create({
			roleId: role.id,
			userId: createdUserId,
			active: true,
		});
		const dbUser = await this.findUserByIdOperation.execute(createdUserId);
		return {
			firstName: dbUser.firstName,
			token,
			lastName: dbUser.lastName,
			id: dbUser.id,
			learners: dbUser.learners,
			roleAssignments: dbUser.roleAssignments,
			status: dbUser.status,
			username: dbUser.username,
		};
	}
}
