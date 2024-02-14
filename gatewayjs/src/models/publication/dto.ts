import Joi from "joi";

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
	crawlerId: Joi.string().hex().length(24)
});
