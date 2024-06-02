import Joi from "joi";

export const idJoiSchema = Joi.string().uuid({ version: "uuidv4" });
