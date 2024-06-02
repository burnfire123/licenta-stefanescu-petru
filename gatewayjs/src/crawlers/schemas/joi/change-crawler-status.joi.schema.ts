import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const changeCrawlerStatusJoiSchema = Joi.object({
	id: idJoiSchema.required(),
	status: Joi.boolean().required(),
	currentUser: currentUserSchema,
});
