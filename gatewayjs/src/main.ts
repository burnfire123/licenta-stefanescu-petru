import { NestFactory } from "@nestjs/core";
import { IoAdapter } from "@nestjs/platform-socket.io";
import { AppModule } from "./app.module";
import { JoiValidationExceptionFilter } from "./exception-filters/joi-validation.exception-filter";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const documentationConfig = new DocumentBuilder()
		.setTitle("Virtual CTP")
		.setDescription("Batchelor thesis project")
		.setVersion("1.0")
		.addBearerAuth()
		.setContact("Petru Stefanescu", "petrustefanescu.ro", "stefanescupetru@yahoo.com")
		.build();
	const document = SwaggerModule.createDocument(app, documentationConfig);
	SwaggerModule.setup("api", app, document);
	app.useWebSocketAdapter(new IoAdapter(app));
	app.useGlobalFilters(new JoiValidationExceptionFilter());
	app.enableShutdownHooks();
	app.enableCors();
	await app.listen(8080);
}
bootstrap();
