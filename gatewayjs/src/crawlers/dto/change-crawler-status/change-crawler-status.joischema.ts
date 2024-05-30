import Joi from "joi";
import { idJoiSchema } from "../../../generics/joischemas/id.joischema";

export const changeCrawlerStatusJoiSchema = Joi.object({
	id: idJoiSchema.required(),
	status: Joi.boolean().required(),
	currentUser: Joi.any().required(),
});
