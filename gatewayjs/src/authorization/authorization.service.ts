import { Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Role } from "../models/Authorization";
import { User, UserRole } from "../models/User";
import FindUserByTokenOperation from "../operations/User/FindUserByTokenOperation";
import FindUserRolesPermissionsOperation from "../operations/User/FindUserRolesPermissionsOperation";

@Injectable()
export class AuthorizationService {
  private rolesPermissions: Map<string, Set<string>> = new Map();
  private findUserByTokenOperation: FindUserByTokenOperation =
    new FindUserByTokenOperation(this.userModel);
  private findUserRolesPermissionsOperation: FindUserRolesPermissionsOperation =
    new FindUserRolesPermissionsOperation(this.userRoleModel);
  constructor(
    @InjectModel(UserRole.name) private userRoleModel: Model<UserRole>,
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Role.name) private roleModel: Model<Role>,
  ) {}
  async init() {
    // const rolePermissions = await this.roleModel
    //   .find({})
    //   .populate(["rolePermission", "permission"])
    //   .exec();
    // for (const role of rolePermissions) {
    //   const { name: roleName } = role;
    //   const currentRolePermissions = new Set<string>();
    //   for (const permission of role.permissions) {
    //     const { name: permissionName } = permission;
    //     currentRolePermissions.add(permissionName);
    //   }
    //   this.rolesPermissions.set(roleName, currentRolePermissions);
    // }
  }
  private hasGeneralResourcePermission(
    routeName: string,
    foundPermissions: Set<string>,
  ) {
    let resource = routeName.match(/^\/(\w+)/)?.[1];
    if (resource.endsWith("s")) {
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
    const unauthorizedError = new UnauthorizedException({
      token: userToken,
      routeName,
      action,
    });
    const user = await this.findUserByTokenOperation.execute(userToken);
    const { permissions } =
      await this.findUserRolesPermissionsOperation.execute(user._id);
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
