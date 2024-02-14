import Joi from "joi";
import { idJoiSchema } from "src/src/utils/validation/id.joischema";

export class PublicationDTO {
	name: string;
	description?: string;
	url: string;
	crawlerId: string;
}

export const publicationJoiSchema = Joi.object({
	name: Joi.string().min(1).required(),
	description: Joi.string().min(1).optional(),
	url: Joi.string().uri().required(),
	crawlerId: idJoiSchema
});
