import Joi from "joi";
import { idJoiSchema } from "../../../generics/joischemas/id.joischema";
import { currentUserSchema } from "../../../generics/joischemas/currentUser.joischema";

export const changeCrawlerStatusJoiSchema = Joi.object({
	id: idJoiSchema.required(),
	status: Joi.boolean().required(),
	currentUser: currentUserSchema,
});
