import { Inject, Injectable } from "@nestjs/common";
import { Command } from "nestjs-command";
import { IPermissionService } from "../permission/permission.interface";
import { PermissionService } from "../permission/permission.service";
import { IRolePermissionService } from "../role-permission/role-permission.interface";
import { RolePermissionService } from "../role-permission/role-permission.service";
import { IRoleService } from "../role/role.interface";
import { RoleService } from "../role/role.service";
import { IUserService } from "../user/user.interface";
import { UserService } from "../user/user.service";

@Injectable()
export class DBCommand {
  constructor(
    @Inject(PermissionService) private permissionService: IPermissionService,
    @Inject(RoleService) private roleService: IRoleService,
    @Inject(RolePermissionService)
    private rolePermissionService: IRolePermissionService,
    @Inject(UserService)
    private userService: IUserService,
  ) {}
  private async seedAuthorization() {
    const permissionIds = await this.seedPermissions();
    const roleIds = await this.seedRoles();
    for (const role of roleIds.entries()) {
      for (const permission of permissionIds.entries()) {
        await this.rolePermissionService.create(
          Object.assign({
            role: role[1],
            permission: permission[1],
          }),
        );
      }
    }
    return {
      permissionIds,
      roleIds,
    };
  }
  private async seedRoles() {
    const roleIds = new Map<string, string>();
    const roles = ["normal", "admin"];
    for (const role of roles) {
      const { id } = await this.roleService.create(
        Object.assign({
          name: role,
        }),
      );
      roleIds.set(role, id);
    }
    return roleIds;
  }
  private async seedPermissions() {
    const permissions = [
      "user.login",
      "user.register",
      "apply.filter",
      "apply.filters",
    ];
    const permissionIds = new Map<string, string>();
    for (const entity of [
      "publication",
      "article",
      "crawler",
      "contentFilterRule",
      "rejectedContent",
      "user",
      "permission",
      "role",
      "crawlerConfig",
      "trainData",
      "target",
      "learner",
    ]) {
      for (const action of ["create", "read", "update", "delete", "*"]) {
        permissions.push(`${entity}.${action}`);
      }
    }
    for (const permission of permissions) {
      const createdPermission = await this.permissionService.create(
        Object.assign({
          name: permission,
          active: true,
        }),
      );
      permissionIds.set(permission, createdPermission.id);
    }
    return permissionIds;
  }
  private async seedUser(roleIds: Map<string, string>) {
    const normalUser = await this.userService.register({
      firstName: "First Name",
      lastName: "Last Name",
      username: "normaluser",
      password: "PasswordForNormal123!",
      roleId: roleIds.get("normal"),
    });
    const adminUser = await this.userService.register({
      firstName: "First Name",
      lastName: "Last Name Admin",
      username: "adminuser",
      password: "PasswordForAdmin123!",
      roleId: roleIds.get("admin"),
    });
    return {
      normalUser,
      adminUser,
    };
  }
  @Command({
    command: "seed",
    describe: "Seeds the database",
  })
  async seed() {
    const { roleIds } = await this.seedAuthorization();
    await this.seedUser(roleIds);
  }
}
