import Joi from "joi";

export const joiSchema = Joi.object({
	title: Joi.string().required(),
	description: Joi.string().optional().allow(''),
	url: Joi.string().uri().required(),
	imageUrl: Joi.string().uri().optional().allow(''),
});
export type CreatePublicationDto = {
	title: string;
	description?: string;
	url: string;
	imageUrl?: string;
}