import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User } from "../models/user";
import { UserRole } from "../models/userrole";
import FindUserByTokenOperation from "../operations/User/FindUserByTokenOperation";
import FindUserRolesPermissionsOperation from "../operations/User/FindUserRolesPermissionsOperation";

@Injectable()
export class AuthorizationService {
  private findUserByTokenOperation: FindUserByTokenOperation =
    new FindUserByTokenOperation(this.userModel);
  private findUserRolesPermissionsOperation: FindUserRolesPermissionsOperation =
    new FindUserRolesPermissionsOperation(this.userRoleModel);
  constructor(
    @InjectModel(UserRole.name) private userRoleModel: Model<UserRole>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}
  private hasGeneralResourcePermission(
    routeName: string,
    foundPermissions: Set<string>,
  ) {
    let resource = routeName.match(/^\/(\w+)/)?.[1];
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
    const user = await this.findUserByTokenOperation.execute(userToken);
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
