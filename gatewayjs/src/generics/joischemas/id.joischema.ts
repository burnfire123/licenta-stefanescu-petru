import Joi from "joi";

export const idJoiSchema = Joi.string().hex().length(24);
