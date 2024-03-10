import Joi from "joi";
import { idJoiSchema } from "../../utils/validation/id.joischema";

export class PublicationDTO {
	name: string;
	description?: string;
	url: string;
	crawlerId: string;
}

export const publicationJoiSchema = Joi.object({
	name: Joi.string().min(1).required(),
	description: Joi.string().allow('').optional(),
	url: Joi.string().uri({
		allowRelative: true
	}).required(),
	crawlerId: idJoiSchema,
	currentUser: Joi.any().required(),
});
