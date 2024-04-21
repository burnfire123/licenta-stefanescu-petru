import { Test, TestingModule } from "@nestjs/testing";
import {
	mockRole,
	mockRolePermission,
	mockUser,
	mockUserRole,
} from "../../utils/test/testUtils";
import { AuthorizationService } from "./authorization.service";
import {
	ConflictException,
	INestApplication,
	UnauthorizedException,
} from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { AuthorizationModule } from "../authorization.module";
import { UserStatus } from "../../users/entities/user-status.entity";
import { faker } from "@faker-js/faker";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { UserRepository } from "../../users/repositories/user.repository";

describe("AuthorizationService", () => {
	let service: AuthorizationService;
	let databaseService: DatabaseService;
	let app: INestApplication;
	let userRepository: IUserRepository;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [AuthorizationModule],
		}).compile();

		service = module.get<AuthorizationService>(AuthorizationService);
		databaseService = module.get<DatabaseService>(DatabaseService);
		userRepository = module.get<IUserRepository>(UserRepository);
		app = module.createNestApplication();
	});

	afterAll(async () => {
		await databaseService.$disconnect();
		await app.close();
	});

	beforeEach(async () => {
		await databaseService.clearDatabase();
	});
	afterEach(async () => {
		await databaseService.clearDatabase();
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});

	describe("Authorize HTTP action", () => {
		it("Should throw an error if no token is provided", async () => {
			await expect(service.authorizeAction("", "route.name")).rejects.toThrow(
				UnauthorizedException,
			);
		});
		it("Should throw an error if provided token doesn't exist", async () => {
			await expect(
				service.authorizeAction(faker.string.uuid(), "route.name"),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Should throw an error if no route name is provided", async () => {
			const user = await mockUser(databaseService);
			await expect(
				service.authorizeAction(user.passwords.at(-1).token, null),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided user isn't active", async () => {
			const user = await mockUser(databaseService, {
				status: UserStatus.disabled,
			});
			await expect(
				service.authorizeAction(user.passwords.at(-1).token, "route.name"),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Should throw an error if provided token exists, but the associated password isn't active", async () => {
			const user = await mockUser(databaseService);
			await
				await expect(
					service.authorizeAction(user.passwords.at(-1).token, "route.name"),
				).rejects.toThrow(UnauthorizedException);
		});
		it("Should throw an error if user doesn't have any permissions", async () => {
			const user = await mockUser(databaseService);
			await expect(
				service.authorizeAction(user.passwords.at(-1).token, "route.name"),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Shouldn't authorize for non existent permission", async () => {
			const rolePermission = await mockRolePermission(databaseService, null, null, {
				name: "resource.create",
			});
			const user = await mockUser(databaseService);
			await mockUserRole(databaseService, {
				userId: user.id,
				roleId: rolePermission.role.id,
			});
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource.delete",
				),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Shouldn't authorize for a permission that this user doesn't have acces", async () => {
			const roleThatUserHasAccess = await mockRole(databaseService);
			const roleThatUserHasNoAccess = await mockRole(databaseService);
			await Promise.all([
				mockRolePermission(
					databaseService,
					{
						roleId: roleThatUserHasAccess.id,
					},
					null,
					{
						name: "resource.create",
					},
				),
				mockRolePermission(
					databaseService,
					{
						roleId: roleThatUserHasAccess.id,
					},
					null,
					{
						name: "resource.update",
					},
				),
				mockRolePermission(
					databaseService,
					{
						roleId: roleThatUserHasNoAccess.id,
					},
					null,
					{
						name: "resource.delete",
					},
				),
			]);
			const user = await mockUser(databaseService);
			await mockUserRole(databaseService, {
				userId: user.id,
				roleId: roleThatUserHasAccess.id,
			});
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource.delete",
				),
			).rejects.toThrow(UnauthorizedException);
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource.create",
				),
			).resolves.toBeUndefined();
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource.update",
				),
			).resolves.toBeUndefined();
		});
		it("Should authorize for resource.* permissions, and should detect plural versions of the resource", async () => {
			const role = await mockRole(databaseService);
			await mockRolePermission(
				databaseService,
				{
					roleId: role.id,
				},
				null,
				{
					name: "resource1.*",
				},
			);
			const user = await mockUser(databaseService);
			await mockUserRole(databaseService, {
				userId: user.id,
				roleId: role.id,
			});
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource2.create",
				),
			).rejects.toThrow(UnauthorizedException);
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource2.anyAction",
				),
			).rejects.toThrow(UnauthorizedException);
			await expect(
				service.authorizeAction(user.passwords.at(-1).token, "/resource2s"),
			).rejects.toThrow(UnauthorizedException);
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource1.create",
				),
			).resolves.toBeUndefined();
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource1.anyAction",
				),
			).resolves.toBeUndefined();
			await expect(
				service.authorizeAction(user.passwords.at(-1).token, "/resource1s"),
			).resolves.toBeUndefined();
		});
		it("Should authorize for full permission name", async () => {
			const role = await mockRole(databaseService);
			await mockRolePermission(
				databaseService,
				{
					roleId: role.id,
				},
				null,
				{
					name: "resource1.action",
				},
			);
			const user = await mockUser(databaseService);
			await mockUserRole(databaseService, {
				userId: user.id,
				roleId: role.id,
			});
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource2.create",
				),
			).rejects.toThrow(UnauthorizedException);
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource1.create",
				),
			).rejects.toThrow(UnauthorizedException);
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource2.action",
				),
			).rejects.toThrow(UnauthorizedException);
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource1.action",
				),
			).resolves.toBeUndefined();
		});
		it("Should authorize for permissions acquired from HTTP verb. Example: POST /resource becomes resource.create", async () => {
			const user = await mockUser(databaseService);
			const rolePermission = await mockRolePermission(databaseService, null, null, {
				name: "resource.create",
			});
			await mockUserRole(databaseService, {
				userId: user.id,
				roleId: rolePermission.role.id,
			});
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource",
					"DELETE",
				),
			).rejects.toThrow(UnauthorizedException);
			await expect(
				service.authorizeAction(
					user.passwords.at(-1).token,
					"/resource",
					"POST",
				),
			).resolves.toBeUndefined();
		});
	});
});
