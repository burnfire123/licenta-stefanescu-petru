import { SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";
import { idSwaggerSchema } from "../../../generics/schemas/swagger/id.swagger.schema";
import { roleSwaggerSchema } from "../../../roles/schemas/swagger/role.swagger.schema";
import { permissionSwaggerSchema } from "../../../permissions/schemas/swagger/permission.swagger.schema";

export const rolePermissionSwaggerSchema: SchemaObject = {
	type: "object",
	properties: {
		id: idSwaggerSchema,
		active: { type: "boolean" },
		roleId: idSwaggerSchema,
		permissionId: idSwaggerSchema,
		role: roleSwaggerSchema,
		permission: permissionSwaggerSchema
	}
}