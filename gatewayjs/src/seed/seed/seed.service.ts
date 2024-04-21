import { Inject, Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
import { IDatabaseService } from '../../database/database.service.interface';
import { Permission } from '../../permissions/entities/permission.entity';
import { Role } from '../../roles/entities/role.entity';
import { CrawlerRepository } from '../../crawlers/repositories/crawler.repository';
import { ICrawlerRepository } from '../../crawlers/repositories/interfaces/crawler.repository.interface';
import { ILearnerRepository } from '../../learners/repositories/interfaces/learner.repository.interface';
import { LearnerRepository } from '../../learners/repositories/learner.repository';
import { IPermissionRepository } from '../../permissions/repositories/interfaces/permission.repository.interface';
import { PermissionRepository } from '../../permissions/repositories/permission.repository';
import { IRolePermissionRepository } from '../../role-permissions/repositories/interfaces/role-permission.repository.interface';
import { RolePermissionRepository } from '../../role-permissions/repositories/role-permission.repository';
import { IRoleRepository } from '../../roles/repositories/interfaces/role.repository.interface';
import { RoleRepository } from '../../roles/repositories/role.repository';
import { IUserRepository } from '../../users/repositories/interfaces/user.repository.interface';
import { UserRepository } from '../../users/repositories/user.repository';
import { ISeedService } from './seed.service.interface';
import { User } from '../../users/entities/user.entity';
import RegisterUserOperation from '../../users/operations/register-user.operation';
import { UserRoleRepository } from '../../user-roles/repositories/user-role.repository';
import { IUserRoleRepository } from '../../user-roles/repositories/interfaces/user-role.repository.interface';

@Injectable()
export class SeedService implements ISeedService {
	private readonly registerUserOperation: RegisterUserOperation;
	constructor(
		@Inject(PermissionRepository) private readonly permissionRepository: IPermissionRepository,
		@Inject(RoleRepository) private readonly roleRepository: IRoleRepository,
		@Inject(RolePermissionRepository) private readonly rolePermissionRepository: IRolePermissionRepository,
		@Inject(UserRepository) private readonly userRepository: IUserRepository,
		@Inject(CrawlerRepository) private readonly crawlerRepository: ICrawlerRepository,
		@Inject(LearnerRepository) private readonly learnerRepository: ILearnerRepository,
		@Inject(DatabaseService) private readonly databaseService: IDatabaseService,
		@Inject(UserRoleRepository) private readonly userRoleRepository: IUserRoleRepository,
	) {
		this.registerUserOperation = new RegisterUserOperation(userRepository, roleRepository, userRoleRepository);
	}

	private async seedAuthorization() {
		const permissionIds = await this.seedPermissions();
		const roleIds = await this.seedRoles();
		for (const role of roleIds.entries()) {
			for (const permission of permissionIds.entries()) {
				await this.rolePermissionRepository.create({
					roleId: role[1].id,
					permissionId: permission[1].id,
				});
			}
		}
		return {
			permissionIds,
			roleIds,
		};
	}
	private async seedRoles() {
		const createdRoles = new Map<string, Role>();
		const roles = ["normal", "admin"];
		for (const role of roles) {
			const result = await this.roleRepository.create({
				name: role,
			});
			createdRoles.set(role, result);
		}
		return createdRoles;
	}
	private async seedPermissions() {
		const permissions = [
			"user.login",
			"user.register",
			"apply.filter",
			"apply.filters",
		];
		const permissionIds = new Map<string, Permission>();
		for (const entity of [
			"publication",
			"article",
			"crawler",
			"contentFilterRule",
			"rejectedContent",
			"user",
			"permission",
			"role",
			"crawlerConfig",
			"trainData",
			"target",
			"learner",
		]) {
			for (const action of ["create", "read", "update", "delete", "*"]) {
				permissions.push(`${entity}.${action}`);
			}
		}
		for (const permission of permissions) {
			const createdPermission = await this.permissionRepository.create({
				name: permission,
				active: true,
			});
			permissionIds.set(permission, createdPermission);
		}
		return permissionIds;
	}
	private async seedUser(roles: Map<string, Role>) {
		const normalUser = await this.registerUserOperation.execute({
			firstName: "First Name",
			lastName: "Last Name",
			username: "normaluser",
			password: "PasswordForNormal123!",
			roleId: roles.get("normal").id,
		});
		const adminUser = await this.registerUserOperation.execute({
			firstName: "First Name",
			lastName: "Last Name Admin",
			username: "adminuser",
			password: "PasswordForAdmin123!",
			roleId: roles.get("admin").id,
		});
		return {
			normalUser,
			adminUser,
		};
	}
	private async seedCrawler(user: Omit<User, "passwords">) {
		return this.crawlerRepository.create({
			type: "recursive",
			currentUser: user,
			configs: [
				{
					name: "url_blacklist",
					value: [
						"comentarii",
						"comments",
						"politica-cookie",
						"politica-confidentialitate",
						"termeni-conditii",
						"#tab",
					],
				},
				{
					name: "delay_time_ms",
					value: 1000,
				},
			],
		});
	}
	private async seedLearner(user: Omit<User, "passwords">) {
		return this.learnerRepository.create({
			currentUser: user,
			configs: [
				{
					name: "accepted_labels",
					value: ["happy", "sad"],
				},
				{
					name: "min_train_data_amount",
					value: 1,
				},
			],
		});
	}
	private async clearDatabase() {
		return this.databaseService.clearDatabase();
	}

	async seed(): Promise<void> {
		await this.clearDatabase();
		const { roleIds } = await this.seedAuthorization();
		const { adminUser } = await this.seedUser(roleIds);
		await this.seedCrawler(adminUser);
		await this.seedLearner(adminUser);
	}

}
