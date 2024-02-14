import Joi from "joi";

export class RolePermissionDTO {
	active?: boolean=true;
	roleId: string;
	permissionId: string;
}

export const rolePermissionJoiSchema = Joi.object({
	roleId: Joi.string().hex().length(24).required(),
	permissionId: Joi.string().hex().length(24).required(),
	active: Joi.bool().optional()
});
