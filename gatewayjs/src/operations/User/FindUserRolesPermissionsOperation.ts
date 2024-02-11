import { NotFoundException } from "@nestjs/common";
import { Model, Types } from "mongoose";
import { UserRole } from "src/src/models/userrole";
import { Operation } from "../Operation";

type IInput = string;
type IOutput = {
  roles: Set<string>;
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
    const [results] = await this.userRoleModel.aggregate<{
      roles: string[];
      permissions: string[];
    }>([
      {
        $lookup: {
          from: "roles",
          localField: "role",
          foreignField: "_id",
          as: "roleObject",
        },
      },
      {
        $unwind: {
          path: "$roleObject",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "rolepermissions",
          localField: "roleObject._id",
          foreignField: "role",
          as: "rolePermissionObject",
        },
      },
      {
        $unwind: {
          path: "$rolePermissionObject",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "permissions",
          localField: "rolePermissionObject.permission",
          foreignField: "_id",
          as: "permissionObject",
        },
      },
      {
        $unwind: {
          path: "$permissionObject",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $match: {
          active: true,
          "roleObject.active": true,
          "rolePermissionObject.active": true,
          "permissionObject.active": true,
          user: new Types.ObjectId(data),
        },
      },
      {
        $project: {
          roleObject: {
            name: true,
          },
          permissionObject: {
            name: true,
          },
        },
      },
      {
        $group: {
          _id: "_id",
          roles: {
            $addToSet: "$roleObject.name",
          },
          permissions: {
            $addToSet: "$permissionObject.name",
          },
        },
      },
    ]);
    if (!results) {
      throw new NotFoundException({
        entity: "user",
        id: data,
      });
    }
    const rolesSet: Set<string> = new Set(results.roles);
    const permissionsSet: Set<string> = new Set(results.permissions);
    return {
      roles: rolesSet,
      permissions: permissionsSet,
    };
  }
}
