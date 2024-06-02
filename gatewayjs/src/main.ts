import { NestFactory } from "@nestjs/core";
import { IoAdapter } from "@nestjs/platform-socket.io";
import { AppModule } from "./app.module";
import { JoiValidationExceptionFilter } from "./exception-filters/joi-validation.exception-filter";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.useWebSocketAdapter(new IoAdapter(app));
	app.useGlobalFilters(new JoiValidationExceptionFilter());
	app.enableShutdownHooks();
	app.enableCors();
	await app.listen(8080);
}
bootstrap();
