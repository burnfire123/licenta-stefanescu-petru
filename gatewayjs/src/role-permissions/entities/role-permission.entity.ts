import { Permission, Role, RolePermission as PrismaRolePermission } from "@prisma/client";

export type RolePermission = PrismaRolePermission & {
	permission: Permission;
	role: Role;
};