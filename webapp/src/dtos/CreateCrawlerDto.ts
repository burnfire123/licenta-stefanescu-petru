import Joi from "joi";

export const joiSchema = Joi.object({
	active: Joi.bool().optional(),
	configs: Joi.object().pattern(
		Joi.string().required(),
		Joi.any().required(),
	),
});

export type CreateCrawlerDto = {
	active?: boolean;
	configs?: object;
}