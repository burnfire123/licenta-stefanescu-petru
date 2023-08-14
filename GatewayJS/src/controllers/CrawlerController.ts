import { ObjectId, WithId } from "mongodb";
import { Crawler } from "../models/Crawler";
import { ICrawlerService } from "../services/CrawlerService";
import { EntityName } from "../models/EntityName";

export default class CrawlerController implements ICrawlerService {
	entityName: EntityName = this.service.entityName;
	constructor(private service: ICrawlerService) { }
	create(data: Crawler): Promise<WithId<Crawler>> {
		return this.service.create(data);
	}
	update(id: ObjectId, data: Crawler): Promise<WithId<Crawler>> {
		return this.service.update(id, data);
	}
	getAll(): Promise<WithId<Crawler>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<Crawler>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<Crawler>> {
		throw new Error("Method not implemented.");
	}
	activateCrawler(id: ObjectId): Promise<Crawler> {
		return this.service.activateCrawler(id);
	}
	deactivateCrawler(id: ObjectId): Promise<Crawler> {
		return this.service.deactivateCrawler(id);
	}

}