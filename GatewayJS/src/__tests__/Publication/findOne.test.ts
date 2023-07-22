import { Db, MongoClient, ObjectId } from "mongodb";
import { EntityName } from "../../models/EntityName";
import { cleanCollections, failTest, insertData } from "../utils";
import { acquireDbConnection } from "../../setup";
import { IPublicationService, PublicationService } from "../../services/PublicationService";
import { Publication } from "../../models/Publication";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";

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
    it("Should throw an error if publication is not found", async () => {
        try {
            await service.findById(new ObjectId(53));
            failTest();
        } catch (err) {
            expect(err).instanceOf(NotFoundError);
        }
    });
    it("Shouldn't find the publication if provided id is wrong", async () => {
        await mockEntity();
        try {
            await service.findById(new ObjectId(53));
            failTest();
        } catch (err) {
            expect(err).instanceOf(NotFoundError);
        }
    });
    it("Should find the publication if provided id is correct", async () => {
        const { _id } = await mockEntity();
        try {
            const result = await service.findById(_id);
            expect(result?._id.equals(_id)).to.be.true;
        } catch (err) {
            throw new Error(`Shouldn't fail! Message: ${err}`);
        }
    });
})