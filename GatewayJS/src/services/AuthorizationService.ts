import { PrismaClient, UserStatus } from "@prisma/client";
import UnauthorizedError from "../models/errors/UnauthorizedError";

export interface IAuthorizationService {

}

export class AuthorizationService implements IAuthorizationService {
    private rolesPermissions: Map<string, Set<string>> = new Map();
    constructor(private dbConnection: PrismaClient) { }
    async init() {
        const rolePermissions = await this.dbConnection.role.findMany({
            include: {
                permissions: {
                    include: {
                        permission: true
                    }
                }
            },
            where: {
                AND: [
                    {
                        active: true
                    },
                    {
                        permissions: {
                            some: {
                                active: true
                            }
                        }
                    },
                    {
                        permissions: {
                            some: {
                                permission: {
                                    active: true
                                }
                            }
                        }
                    }
                ]
            }
        });
        for (const role of rolePermissions) {
            const { name: roleName } = role;
            const currentRolePermissions = new Set<string>();
            for (const permission of role.permissions) {
                const { permission: { name: permissionName } } = permission;
                currentRolePermissions.add(permissionName);
            }
            this.rolesPermissions.set(roleName, currentRolePermissions);
        }
    }
    private hasGeneralResourcePermission(routeName: string, foundPermissions: Set<string>) {
        let resource = routeName.match(/^\/(\w+)/)?.[1];
        if (resource.endsWith("s")) {
            resource = resource.substring(0, resource.length - 1);
        }
        return foundPermissions.has(`${resource}.*`);
    }
    private hasRouteNamePermission(routeName: string, foundPermissions: Set<string>) {
        const name = routeName.match(/^\/([\w\.]+)\/?/)[1];
        return foundPermissions.has(name);
    }
    private hasResourceActionPermission(routeName: string, foundPermissions: Set<string>, action?: string) {
        const partsRegex = /^\/([\w\.]+)\/?/;
        let resourceName = partsRegex.exec(routeName)[1];
        if (resourceName.endsWith('s')) {
            resourceName = resourceName.substring(0, resourceName.length - 1);
        }
        const actionPermissionSuffix = {
            POST: "create",
            PUT: "update",
            GET: "read",
            DELETE: "delete",
            PATCH: "update"
        };
        if (action && actionPermissionSuffix[action]) {
            const permission = `${resourceName}.${actionPermissionSuffix[action]}`;
            return foundPermissions.has(permission);
        }
        return false;
    }

    async authorizeAction(userToken: string, routeName: string, action?: string) {
        const unauthorizedError = new UnauthorizedError(userToken);
        const userPassword = await this.dbConnection.userPassword.findFirst({
            where: {
                token: userToken
            },
            include: {
                user: {
                    include: {
                        roles: {
                            include: {
                                role: {
                                    include: {
                                        permissions: {
                                            include: {
                                                permission: true
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        if (!userPassword || !userPassword.active || userPassword.user.roles.length === 0 || userPassword.user.status === UserStatus.disabled) {
            throw unauthorizedError;
        }
        const foundPermissions = new Set<string>(userPassword.user.roles.map(role => role.role.permissions.map(permission => permission.permission.name)).flat());
        const hasGeneralResourcePermission = this.hasGeneralResourcePermission(routeName, foundPermissions);
        const hasRouteNamePermission = this.hasRouteNamePermission(routeName, foundPermissions);
        const hasResourceActionPermission = this.hasResourceActionPermission(routeName, foundPermissions, action);
        const authorizationStrategies = [
            hasGeneralResourcePermission,
            hasRouteNamePermission,
            hasResourceActionPermission
        ];
        if (!authorizationStrategies.some(strategy => !!strategy)) {
            throw unauthorizedError;
        }
        return;
    }
}