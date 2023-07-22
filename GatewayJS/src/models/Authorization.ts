import { BasicEntity } from "./BasicEntity";
import { UserRole } from "./User";

export interface Permission extends BasicEntity {
  name: string;
  active: boolean;
  roles: RolePermission[];
}

export interface RolePermission extends BasicEntity {
  active: boolean;
  permission: Permission;
  role: Role;
}

export interface Role extends BasicEntity {
  active: boolean;
  name: string;
  permissions: RolePermission[];
  users: UserRole[];
}
