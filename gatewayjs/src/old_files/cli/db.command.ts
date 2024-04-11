import { Inject, Injectable } from "@nestjs/common";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { Command } from "nestjs-command";
import { IPermissionService } from "../permission/permission.interface";
import { PermissionService } from "../permission/permission.service";
import { cleanCollections } from "../../utils/test/testUtils";

@Injectable()
export class DBCommand {
	constructor(
		@Inject(PermissionService) private permissionService: IPermissionService,
		@Inject(RoleService) private roleService: IRoleService,
		@Inject(RolePermissionService)
		private rolePermissionService: IRolePermissionService,
		@Inject(UserService)
		private userService: IUserService,
		@Inject(CrawlerService)
		private crawlerService: ICrawlerService,
		@Inject(LearnerService)
		private learnerService: ILearnerService,
		@InjectConnection()
		private dbConnection: Connection,
	) { }
	private async seedAuthorization() {
		const permissionIds = await this.seedPermissions();
		const roleIds = await this.seedRoles();
		for (const role of roleIds.entries()) {
			for (const permission of permissionIds.entries()) {
				await this.rolePermissionService.create({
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
		const createdRoles = new Map<string, RoleDocument>();
		const roles = ["normal", "admin"];
		for (const role of roles) {
			const result = await this.roleService.create({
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
		const permissionIds = new Map<string, PermissionDocument>();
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
			const createdPermission = await this.permissionService.create({
				name: permission,
				active: true,
			});
			permissionIds.set(permission, createdPermission);
		}
		return permissionIds;
	}
	private async seedUser(roles: Map<string, RoleDocument>) {
		const normalUser = await this.userService.register({
			firstName: "First Name",
			lastName: "Last Name",
			username: "normaluser",
			password: "PasswordForNormal123!",
			roleId: roles.get("normal").id,
		});
		const adminUser = await this.userService.register({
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
	private async seedCrawler(user: User) {
		return this.crawlerService.create({
			type: "recursive",
			currentUser: user as UserDocument,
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
	private async seedLearner(user: User) {
		return this.learnerService.create({
			currentUser: user as UserDocument,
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
		return cleanCollections(Object.values(this.dbConnection.models));
	}
	@Command({
		command: "seed",
		describe: "Seeds the database",
	})
	async seed() {
		await this.clearDatabase();
		const { roleIds } = await this.seedAuthorization();
		const { adminUser } = await this.seedUser(roleIds);
		await this.seedCrawler(adminUser);
		await this.seedLearner(adminUser);
	}
}
