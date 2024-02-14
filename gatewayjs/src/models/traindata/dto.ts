import Joi from "joi";
import { idJoiSchema } from "src/src/utils/validation/id.joischema";

export class TrainDataDTO {
	articleId: string;
	paragraph: string;
	labels: { [key: string]: number }
}

export const trainDataJoiSchema = Joi.object({
	articleId: idJoiSchema.required(),
	paragraph: Joi.string().min(1).required(),
	labels: Joi.object().pattern(/^/, Joi.number()).min(1).required()
});
