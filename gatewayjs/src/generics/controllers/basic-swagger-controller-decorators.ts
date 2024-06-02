import { applyDecorators } from "@nestjs/common";
import { ApiBearerAuth, ApiConflictResponse, ApiTooManyRequestsResponse, ApiUnauthorizedResponse } from "@nestjs/swagger";

export function BasicSwaggerController() {
	return applyDecorators(
		ApiUnauthorizedResponse({
			description: "Provided token isn't valid, is missing, or the user doesn't have the permission to do an action"
		}),
		ApiConflictResponse({
			description: "The request can't be processed because the provided data isn't valid",
			schema: {
				type: "object",
				properties: {
					error: { type: "string", description: "Aggregated errors", example: "\"name\" is required." },
					timestamp: { type: "string", description: "When the error took place, ISO time." }
				}
			}
		}),
		ApiTooManyRequestsResponse({
			description: "The request can't be processed because you have made too many requests in a short period of time. Try again later",
		}),
		ApiBearerAuth()
	)
}