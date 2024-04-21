import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: `./configs/${process.env.NODE_ENV}/.env`,
		}),
	],
	exports: [ConfigModule],
})
export class ConfigurationModule {

}
