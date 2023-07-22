import { Db, MongoClient, ObjectId } from "mongodb";
import { EntityName } from "../../models/EntityName";
import { cleanCollections, failTest, getAll, insertData } from "../utils";
import { Crawler, CrawlerType } from "../../models/Crawler";
import { acquireDbConnection } from "../../setup";
import { IPublicationService, PublicationService } from "../../services/PublicationService";
import { Publication } from "../../models/Publication";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import ConflictError from "../../models/errors/ConflictError";
import ValidationError from "../../models/errors/ValidationError";

describe('Create publication', () => {
    let mongoConnection: MongoClient;
    let dbConnection: Db;
    let service: IPublicationService;
    const collections: EntityName[] = ["publication", "crawler"];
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
    const mockCrawler = async (data?: Partial<Crawler>) => {
        return insertData<Crawler>(dbConnection, "crawler", {
            active: true,
            configs: [],
            publications: [],
            type: CrawlerType.manual,
            ...data
        });
    }
    it("Should throw an error if provided crawler doesn't exist", async () => {
        try {
            await service.create({
                crawlerId: new ObjectId(53),
                name: undefined,
                url: undefined
            });
            failTest();
        } catch (err) {
            expect(err).instanceOf(NotFoundError);
        }
    });
    it("Should throw an error if provided crawler is disabled", async () => {
        const crawler = await mockCrawler({
            active: false
        });
        try {
            await service.create({
                crawlerId: crawler._id,
                name: undefined,
                url: undefined,
            });
            failTest();
        } catch (err) {
            expect(err).instanceOf(ConflictError);
        }
    });
    it("Should throw an error if provided data is invalid", async () => {
        const crawler = await mockCrawler();
        try {
            await service.create({
                crawlerId: crawler._id,
                name: undefined,
                url: undefined,
            });
            failTest();
        } catch (err) {
            expect(err).instanceOf(ValidationError);
        }
    });
    it('Should create the publication if all data is valid', async () => {
        const crawler = await mockCrawler();
        const result = await service.create({
            crawlerId: crawler._id,
            name: "Adevarul",
            url: "https://www.adevarul.ro/",
        });
        expect(result).to.not.be.a("Publication");
        const all = await getAll<Publication>(dbConnection, "publication");
        expect(all.length).to.eq(1);
    });
})