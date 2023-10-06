import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { UserRole } from "./User";

@Schema({
  timestamps: true,
})
export class Role extends Document {
  @Prop({
    required: true,
    default: true,
  })
  active: boolean;
  @Prop({
    required: true,
  })
  name: string;
  @Prop({
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "RolePermission",
      },
    ],
    required: true,
    default: [],
  })
  permissionAssignments: RolePermission[];
  @Prop({
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserRole",
      },
    ],
    required: true,
    default: [],
  })
  users: UserRole[];
}

export const RoleSchema = SchemaFactory.createForClass(Role);

@Schema({
  timestamps: true,
})
export class Permission extends Document {
  @Prop({
    required: true,
  })
  name: string;
  @Prop({
    required: true,
    default: true,
  })
  active: boolean;
  @Prop({
    required: true,
    default: [],
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: "RolePermission" }],
  })
  roleAssignments: RolePermission[];
}

export const PermissionSchema = SchemaFactory.createForClass(Permission);

// export const PermissionSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     active: { type: Boolean, required: true, default: true },
//     roleAssignments: [
//       { type: mongoose.Schema.Types.ObjectId, ref: "rolePermission" },
//     ],
//   },
//   {
//     timestamps: true,
//   },
// );

// export const PermissionModel = mongoose.model<Permission>(
//   "permission",
//   PermissionSchema,
// );

@Schema({
  timestamps: true,
})
export class RolePermission extends Document {
  @Prop({
    required: true,
    default: true,
  })
  active: boolean;
  @Prop({
    required: true,
    ref: "Permission",
    type: mongoose.Schema.Types.ObjectId,
  })
  permission: Permission;
  @Prop({
    required: true,
    ref: "Role",
    type: mongoose.Schema.Types.ObjectId,
  })
  role: Role;
}

export const RolePermissionSchema =
  SchemaFactory.createForClass(RolePermission);
