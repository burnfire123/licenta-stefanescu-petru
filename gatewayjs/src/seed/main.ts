import { NestFactory } from "@nestjs/core";
import { SeedModule } from "./seed.module";
import { SeedService } from "./seed/seed.service";
import { ISeedService } from "./seed/seed.service.interface";

async function main() {
	const app = await NestFactory.createApplicationContext(SeedModule);
	const seedingService: ISeedService = app.get(SeedService);
	await seedingService.seed();
	await app.close();
}

main();