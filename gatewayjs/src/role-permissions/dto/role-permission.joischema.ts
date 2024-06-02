import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/joischemas/currentUser.joischema";

export const rolePermissionJoiSchema = Joi.object({
	id: idJoiSchema,
	roleId: idJoiSchema.required(),
	permissionId: idJoiSchema.required(),
	active: Joi.bool().optional(),
	currentUser: currentUserSchema,
});
