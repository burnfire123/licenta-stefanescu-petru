import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const rolePermissionJoiSchema = Joi.object({
	id: idJoiSchema,
	roleId: idJoiSchema.required(),
	permissionId: idJoiSchema.required(),
	active: Joi.bool().optional(),
	currentUser: currentUserSchema,
});
