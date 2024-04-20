import { Role as PrismaRole, RolePermission } from "@prisma/client";

export type Role = PrismaRole & {
	permissionAssignments: RolePermission[];
};