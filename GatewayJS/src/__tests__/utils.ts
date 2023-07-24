import { Db, WithId } from "mongodb";
import { EntityName } from "../models/EntityName";
import { BasicEntity } from "../models/BasicEntity";
import { Publication } from "../models/Publication";
import { Crawler, CrawlerType } from "../models/Crawler";
import { TrainData } from "../models/TrainData";
import { Article } from "../models/Article";

export async function cleanCollection(db: Db, collectionName: EntityName) {
	return db.collection(collectionName).deleteMany();
}

export async function cleanCollections(db: Db, collections: EntityName[]) {
	return Promise.all(collections.map(collection => cleanCollection(db, collection)));
}

export async function insertData<T extends BasicEntity>(db: Db, collectionName: EntityName, data: T) {
	const { insertedId } = await db.collection(collectionName).insertOne(data);
	return db.collection(collectionName).findOne<WithId<T>>({
		_id: insertedId
	});
}

export async function getAll<T extends BasicEntity>(db: Db, collectionName: EntityName) {
	return db.collection<T>(collectionName).find<T>({}).toArray();
}

export async function mockPublication(dbConnection: Db, data?: Partial<Publication>) {
	return insertData<Publication>(dbConnection, "publication", {
		name: "Publication",
		url: "http://www.url.com",
		...data
	});
}

export async function mockCrawler (dbConnection:Db, data?: Partial<Crawler>) {
	return insertData<Crawler>(dbConnection, "crawler", {
		active: true,
		configs: [],
		publications: [],
		type: CrawlerType.manual,
		...data
	});
}

export async function mockArticle (dbConnection:Db, data?: Partial<Article>) {
	return insertData<Article>(dbConnection, "article", {
		name: "Article",
		content: [
			"Sentence that comes from an article"
		],
		url: "http://www.url.com",
		occurrences: [],
		rejectedContent: [],
		trainingData: [],
		...data
	});
}

export async function mockTrainData(dbConnection:Db, data?: Partial<TrainData>) {
	return insertData<TrainData>(dbConnection, "trainData", {
		paragraph: "Sentence that comes from an article",
		labels: [
			{
				name: "Happy",
				value: 1
			},
			{
				name: "Angry",
				value: -1
			},
			{
				name: "Confused",
				value: 1
			}
		],
		...data
	});
}

export function failTest(should: boolean = true, reason?: Error) {
	throw new Error(`Should${!should?"n't":""} fail!${reason?" Reason: "+JSON.stringify(reason):""}`);
}