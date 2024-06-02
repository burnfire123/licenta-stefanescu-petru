import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";
import { rolePermissionSwaggerSchema } from "../../../role-permissions/schemas/swagger/role-permission.joi.schema";

export const permissionSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		active: { type: "boolean" },
		name: { type: "string" },
		RolePermission: {
			type: "array",
			items: rolePermissionSwaggerSchema,
		}
	}
}