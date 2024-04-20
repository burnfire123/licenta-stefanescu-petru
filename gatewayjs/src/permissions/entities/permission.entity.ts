import { Permission as PrismaPermission, RolePermission } from "@prisma/client";

export type Permission = PrismaPermission & { RolePermission: RolePermission[] };