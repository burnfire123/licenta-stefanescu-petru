import { NotFoundException } from "@nestjs/common";
import { Db } from "mongodb";
import { WithId } from "src/src/models/WithId";
import { Role, Permission } from "../../models/Authorization";
import { UserStatus } from "../../models/User";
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
  constructor(dbConnection: Db) {
    super(dbConnection, "user");
  }
  async execute(data: string): Promise<IOutput> {
    const results = await this.dbConnection
      .collection(this.entityName)
      .aggregate<
        WithId<{
          roles: Role[];
          permissions: Permission[];
        }>
      >([
        {
          $lookup: {
            from: "userRole",
            localField: "_id",
            foreignField: "userId",
            as: "userRole",
          },
        },
        {
          $unwind: {
            path: "$userRole",
          },
        },
        {
          $lookup: {
            from: "role",
            localField: "userRole.roleId",
            foreignField: "_id",
            as: "role",
          },
        },
        {
          $unwind: {
            path: "$role",
          },
        },
        {
          $lookup: {
            from: "rolePermission",
            localField: "role._id",
            foreignField: "roleId",
            as: "rolePermission",
          },
        },
        {
          $unwind: {
            path: "$rolePermission",
          },
        },
        {
          $lookup: {
            from: "permission",
            localField: "rolePermission.permissionId",
            foreignField: "_id",
            as: "permission",
          },
        },
        {
          $unwind: {
            path: "$permission",
          },
        },
        {
          $match: {
            status: UserStatus.active,
            "userRole.active": true,
            "role.active": true,
            "rolePermission.active": true,
            "permission.active": true,
            _id: data,
          },
        },
        {
          $project: {
            role: true,
            permission: true,
          },
        },
        {
          $group: {
            _id: "$_id",
            roles: {
              $addToSet: "$role",
            },
            permissions: {
              $addToSet: "$permission",
            },
          },
        },
      ])
      .toArray();
    if (!results) {
      throw new NotFoundException({
        entity: "user",
        id: data,
      });
    }
    const [result] = results;
    const rolesSet = new Set(result.roles);
    const permissionsSet = new Set(
      result.permissions.map((permission) => permission.name),
    );
    return {
      roles: rolesSet,
      permissions: permissionsSet,
    };
  }
}
