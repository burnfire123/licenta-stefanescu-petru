import Joi from "joi";

export const joiSchema = Joi.object({
	active: Joi.bool().optional(),
	type: Joi.string().required().min(1),
	configs: Joi.object().pattern(
		Joi.string().required(),
		Joi.any().required(),
	),
});

export type CreateCrawlerDto = {
	active?: boolean;
	type: string;
	configs?: object;
}