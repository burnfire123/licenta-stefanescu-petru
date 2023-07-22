import { Db } from "mongodb";
import UnauthorizedError from "../models/errors/UnauthorizedError";
import { Role } from "../models/Authorization";

export interface IAuthorizationService {
}

export class AuthorizationService implements IAuthorizationService {
  private rolesPermissions: Map<string, Set<string>> = new Map();
  constructor(private dbConnection: Db) {}
  async init() {
    const rolePermissions = await this.dbConnection.collection<Role>("role")
      .aggregate([
        {
          $lookup: {
            from: "rolePermission",
            localField: "_id",
            foreignField: "roleId",
            as: "rolePermissionAssignments",
          },
        },
        {
          $lookup: {
            from: "permission",
            localField: "rolePermissionAssignments.permissionId",
            foreignField: "_id",
            as: "permissions",
          },
        },
      ]).toArray();
    for (const role of rolePermissions) {
      const { name: roleName } = role;
      const currentRolePermissions = new Set<string>();
      for (const permission of role.permissions) {
        const { name: permissionName } = permission;
        currentRolePermissions.add(permissionName);
      }
      this.rolesPermissions.set(roleName, currentRolePermissions);
    }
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
    const unauthorizedError = new UnauthorizedError(userToken);
    const [dbPermissionsResults] = await this.dbConnection.collection("userPassword").aggregate([
      {
        '$match': {
          'token': userToken,
          'active': true
        }
      }, {
        '$lookup': {
          'from': 'user', 
          'localField': 'userId', 
          'foreignField': '_id', 
          'as': 'user'
        }
      }, {
        '$unwind': {
          'path': '$user'
        }
      }, {
        '$lookup': {
          'from': 'userRole', 
          'localField': 'user._id', 
          'foreignField': 'userId', 
          'as': 'userRole'
        }
      }, {
        '$unwind': {
          'path': '$userRole'
        }
      }, {
        '$lookup': {
          'from': 'role', 
          'localField': 'userRole.roleId', 
          'foreignField': '_id', 
          'as': 'role'
        }
      }, {
        '$unwind': {
          'path': '$role'
        }
      }, {
        '$lookup': {
          'from': 'rolePermission', 
          'localField': 'role._id', 
          'foreignField': 'roleId', 
          'as': 'rolePermission'
        }
      }, {
        '$unwind': {
          'path': '$rolePermission'
        }
      }, {
        '$lookup': {
          'from': 'permission', 
          'localField': 'rolePermission.permissionId', 
          'foreignField': '_id', 
          'as': 'permission'
        }
      }, {
        '$unwind': {
          'path': '$permission'
        }
      }, {
        '$match': {
          'userRole.active': true, 
          'role.active': true, 
          'rolePermission.active': true, 
          'permission.active': true
        }
      }, {
        '$project': {
          'permission': {
            'name': true
          }, 
          '_id': false
        }
      }, {
        '$group': {
          '_id': '$_id', 
          'permissions': {
            '$push': '$permission.name'
          }
        }
      }
    ]).toArray();
    const foundPermissions = new Set<string>(dbPermissionsResults.permissions);
    if ( foundPermissions.size === 0) {
      throw unauthorizedError;
    }
    const hasGeneralResourcePermission = this.hasGeneralResourcePermission(
      routeName,
      foundPermissions,
    );
    const hasRouteNamePermission = this.hasRouteNamePermission(
      routeName,
      foundPermissions,
    );
    const hasResourceActionPermission = this.hasResourceActionPermission(
      routeName,
      foundPermissions,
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
