import { NotFoundException } from "@nestjs/common";
import { Model } from "mongoose";
import { Role } from "../../models/Authorization";
import { UserRole } from "../../models/User";
import { Operation } from "../Operation";

type IInput = string;
type IOutput = {
  roles: Set<Role>;
  permissions: Set<string>;
};

export default class FindUserRolesPermissionsOperation extends Operation<
  IInput,
  IOutput
> {
  constructor(private userRoleModel: Model<UserRole>) {
    super();
  }
  async execute(data: string): Promise<IOutput> {
    const results = await this.userRoleModel.find<UserRole>({
      userId: data,
      active: true,
      role: {
        active: true,
        permissionAssignments: {
          active: true,
          permission: {
            active: true,
          },
        },
      },
    });
    if (!(results && results.length)) {
      throw new NotFoundException({
        entity: "user",
        id: data,
      });
    }
    const rolesSet: Set<Role> = new Set();
    const permissionsSet: Set<string> = new Set();
    for (const result of results) {
      rolesSet.add(result.role);
      for (const pa of result.role.permissionAssignments) {
        permissionsSet.add(pa.permission.name);
      }
    }
    return {
      roles: rolesSet,
      permissions: permissionsSet,
    };
  }
}
