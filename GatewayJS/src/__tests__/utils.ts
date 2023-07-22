import { Db, MongoClient, WithId } from "mongodb";
import { EntityName } from "../models/EntityName";
import { BasicEntity } from "../models/BasicEntity";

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

export function failTest() {
    throw new Error("Should fail!");
}