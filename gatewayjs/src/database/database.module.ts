import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigurationModule } from '../configuration/configuration.module';
import { DatabaseService } from './database.service';

@Module({
	imports: [
		ConfigurationModule,
		MongooseModule.forRootAsync({
			useFactory(configService: ConfigService) {
				return {
					uri: configService.getOrThrow("MONGO_URL"),
				};
			},
			inject: [ConfigService]
		}),
	],
	exports: [
		DatabaseService
	],
	providers: [DatabaseService]
})
export class DatabaseModule { }
