import { ExceptionFilter, Catch, ArgumentsHost } from '@nestjs/common';
import { Response } from 'express';
import { ValidationError } from 'joi';

@Catch(ValidationError)
export class JoiValidationExceptionFilter implements ExceptionFilter {
	catch(exception: ValidationError, host: ArgumentsHost) {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();
		const status = 409;

		response
			.status(status)
			.json({
				error: exception.message,
				timestamp: new Date().toISOString(),
			});
	}
}