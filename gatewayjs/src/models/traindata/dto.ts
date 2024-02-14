import Joi from "joi";

export class TrainDataDTO {
	articleId: string;
	paragraph: string;
	labels: { [key: string]: number }
}

export const trainDataJoiSchema = Joi.object({
	articleId: Joi.string().hex().length(24).required(),
	paragraph: Joi.string().min(1).required(),
	labels: Joi.object().pattern(/^/, Joi.number()).min(1).required()
});
