import { Db, MongoClient, ObjectId } from "mongodb";
import { EntityName } from "../../models/EntityName";
import { cleanCollections, insertData } from "../utils";
import { acquireDbConnection } from "../../setup";
import { IPublicationService, PublicationService } from "../../services/PublicationService";
import { Publication } from "../../models/Publication";
import { cleanCollection } from "../utils";
import { expect } from "chai";

describe('Find one publication', () => {
    let mongoConnection: MongoClient;
    let dbConnection: Db;
    let service: IPublicationService;
    const collections: EntityName[] = ["publication", "crawler"];
    const entityName: EntityName = "publication";
    before(async () => {
        mongoConnection = await acquireDbConnection();
        dbConnection = mongoConnection.db(process.env.MONGO_DB);
        service = new PublicationService(dbConnection);
    });
    after(async () => {
        return mongoConnection.close();
    });
    beforeEach(async () => {
        await cleanCollections(dbConnection, collections);
    });
    afterEach(async () => {
        await cleanCollections(dbConnection, collections);
    });
    const mockEntity = async (data?: Partial<Publication>) => {
        return insertData<Publication>(dbConnection, entityName, {
            name: "name",
            url: "url",
            ...data
        });
    }
    it("Should not find any elements at first", async () => {
        const results = await service.getAll();
        expect(results.length).to.eq(0);
    });
    it("Should find one element if it is inserted", async () => {
        await mockEntity();
        const results = await service.getAll();
        expect(results.length).to.eq(1);
    });
    it("Should not find an element if it is deleted", async () => {
        await cleanCollection(dbConnection, entityName);
        const results = await service.getAll();
        expect(results.length).to.eq(0);
    });
})