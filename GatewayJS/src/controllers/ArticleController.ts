import { WithId, ObjectId } from "mongodb";
import { Article } from "../models/Article";
import { EntityName } from "../models/EntityName";
import { IArticleService } from "../services/ArticleService";

export default class ArticleController implements IArticleService {
	entityName: EntityName;
	create(data: Article): Promise<WithId<Article>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: Article): Promise<WithId<Article>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<Article>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<Article>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<Article>> {
		throw new Error("Method not implemented.");
	}
    
}