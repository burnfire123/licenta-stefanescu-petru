import { CRUDService, ICRUDService } from "./CRUDService";
import ChangeCrawlerStatusOperation from "./operations/Crawler/ChangeCrawlerStatusOperation";
import CreateCrawlerOperation from "./operations/Crawler/CreateOperation";
import { Crawler } from "../models/Crawler";
import { Db, ObjectId } from "mongodb";
import { Injectable } from "@nestjs/common";

export interface ICrawlerService extends ICRUDService<Crawler> {
  activateCrawler(id: ObjectId): Promise<Crawler>;
  deactivateCrawler(id: ObjectId): Promise<Crawler>;
}

@Injectable()
export class CrawlerService extends CRUDService<Crawler>
	implements ICrawlerService {
	private async changeCrawlerStatus(
		id: ObjectId,
		status: boolean,
	): Promise<Crawler> {
		return this.changeCrawlerStatusOperation.execute({ id, status });
	}
	async activateCrawler(id: ObjectId): Promise<Crawler> {
		return this.changeCrawlerStatus(id, true);
	}
	deactivateCrawler(id: ObjectId): Promise<Crawler> {
		return this.changeCrawlerStatus(id, false);
	}
	constructor(dbConnection: Db) {
		super(dbConnection, "crawler", {
			type: {
				type: "string",
				inclusion: ["recursive", "robots_file", "manual"],
			},
			userId: {
				presence: true,
			},
		}, {
			publications: true,
		});
	}
	private changeCrawlerStatusOperation: ChangeCrawlerStatusOperation =
		new ChangeCrawlerStatusOperation(this.dbConnection);
	protected createOperation: CreateCrawlerOperation =
		new CreateCrawlerOperation(
			this.dbConnection,
		);
}
