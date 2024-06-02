import { applyDecorators } from "@nestjs/common";
import { ApiBearerAuth, ApiUnauthorizedResponse } from "@nestjs/swagger";

export function BasicSwaggerController() {
	return applyDecorators(
		ApiUnauthorizedResponse({
			description: "Provided token isn't valid, is missing, or the user doesn't have the permission to do an action"
		}),
		ApiBearerAuth()
	)
}