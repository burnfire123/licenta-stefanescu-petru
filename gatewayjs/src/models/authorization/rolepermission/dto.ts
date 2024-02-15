import Joi from "joi";
import { idJoiSchema } from "../../../utils/validation/id.joischema";

export class RolePermissionDTO {
	active?: boolean=true;
	roleId: string;
	permissionId: string;
}

export const rolePermissionJoiSchema = Joi.object({
	roleId: idJoiSchema.required(),
	permissionId: idJoiSchema.required(),
	active: Joi.bool().optional()
});
