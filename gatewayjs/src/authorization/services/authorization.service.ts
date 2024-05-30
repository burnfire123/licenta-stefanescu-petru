import {
	ConflictException,
	Inject,
	Injectable,
	UnauthorizedException,
} from "@nestjs/common";
import { UserRoleRepository } from "../../user-roles/repositories/user-role.repository";
import { UserRepository } from "../../users/repositories/user.repository";
import { IUserRoleRepository } from "../../user-roles/repositories/interfaces/user-role.repository.interface";
import FindUserByTokenOperation from "../../users/operations/find-user-by-token.operation";
import FindUserRolesPermissionsOperation from "../../users/operations/FindUserRolesPermissionsOperation";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";

@Injectable()
export class AuthorizationService {
	private findUserByTokenOperation: FindUserByTokenOperation;
	private findUserRolesPermissionsOperation: FindUserRolesPermissionsOperation;
	constructor(
		@Inject(UserRoleRepository)
		userRoleRepository: IUserRoleRepository,
		@Inject(UserRepository)
		userRepository: IUserRepository,
	) {
		this.findUserByTokenOperation = new FindUserByTokenOperation(userRepository);
		this.findUserRolesPermissionsOperation =
			new FindUserRolesPermissionsOperation(userRoleRepository);
	}
	private hasGeneralResourcePermission(
		routeName: string,
		foundPermissions: Set<string>,
	) {
		let resource = routeName.match(/^\/([\w-]+)/)?.[1];
		if (resource?.endsWith("s")) {
			resource = resource.substring(0, resource.length - 1);
		}
		return foundPermissions.has(`${resource}.*`);
	}
	private hasRouteNamePermission(
		routeName: string,
		foundPermissions: Set<string>,
	) {
		const name = routeName.match(/^\/([\w\.]+)\/?/)[1];
		return foundPermissions.has(name);
	}
	private hasResourceActionPermission(
		routeName: string,
		foundPermissions: Set<string>,
		action?: string,
	) {
		const partsRegex = /^\/([\w\.]+)\/?/;
		let resourceName = partsRegex.exec(routeName)[1];
		if (resourceName.endsWith("s")) {
			resourceName = resourceName.substring(0, resourceName.length - 1);
		}
		const actionPermissionSuffix = {
			POST: "create",
			PUT: "update",
			GET: "read",
			DELETE: "delete",
			PATCH: "update",
		};
		if (action && actionPermissionSuffix[action]) {
			const permission = `${resourceName}.${actionPermissionSuffix[action]}`;
			return foundPermissions.has(permission);
		}
		return false;
	}

	async authorizeAction(userToken: string, routeName: string, action?: string) {
		if (!routeName) {
			throw new ConflictException({
				error: "Route name not provided",
			});
		}
		const unauthorizedError = new UnauthorizedException({
			token: userToken,
			routeName,
			action,
		});
		const user = await this.findUserByTokenOperation.execute(userToken).catch(() => {
			throw unauthorizedError;
		});
		const { permissions } =
			await this.findUserRolesPermissionsOperation.execute(user.id);
		if (permissions.size === 0) {
			throw unauthorizedError;
		}
		const hasGeneralResourcePermission = this.hasGeneralResourcePermission(
			routeName,
			permissions,
		);
		const hasRouteNamePermission = this.hasRouteNamePermission(
			routeName,
			permissions,
		);
		const hasResourceActionPermission = this.hasResourceActionPermission(
			routeName,
			permissions,
			action,
		);
		const authorizationStrategies = [
			hasGeneralResourcePermission,
			hasRouteNamePermission,
			hasResourceActionPermission,
		];
		if (!authorizationStrategies.some((strategy) => !!strategy)) {
			throw unauthorizedError;
		}
		return;
	}
}
