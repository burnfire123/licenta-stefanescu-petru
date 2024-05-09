import { Module } from '@nestjs/common';
import { ConfigurationModule } from '../configuration/configuration.module';
import { DatabaseService } from './database.service';

@Module({
	imports: [
		ConfigurationModule,
	],
	exports: [
		DatabaseService
	],
	providers: [DatabaseService]
})
export class DatabaseModule { }
