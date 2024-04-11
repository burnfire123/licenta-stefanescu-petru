import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { IDatabaseService } from './database.service.interface';
import { Connection } from "mongoose";

@Injectable()
export class DatabaseService implements IDatabaseService {
	constructor(@InjectConnection() private readonly connection: Connection) {

	}
	async clearDatabase(): Promise<void> {
		await Promise.all(Object.values(this.connection.models).map(model => model.deleteMany()));
	}

}
