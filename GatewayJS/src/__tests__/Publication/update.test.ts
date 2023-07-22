import { Db, MongoClient, ObjectId } from "mongodb";
import { EntityName } from "../../models/EntityName";
import { cleanCollections, failTest, insertData } from "../utils";
import { Crawler, CrawlerType } from "../../models/Crawler";
import { acquireDbConnection } from "../../setup";
import { IPublicationService, PublicationService } from "../../services/PublicationService";
import NotFoundError from "../../models/errors/NotFoundError";
import ValidationError from "../../models/errors/ValidationError";
import { expect } from "chai";
import ConflictError from "../../models/errors/ConflictError";
import { Publication } from "../../models/Publication";

describe('Update publication', () => {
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
    const mockPublication = async (data?: Partial<Publication>) => {
        return insertData<Publication>(dbConnection, "publication", {
            name: "Publication",
            url: "http://www.url.com",
            ...data
        });
    };
    it("Should throw an error if provided crawler doesn't exist", async () => {
        const crawler = await mockCrawler({
            active: false
        });
        const publication = await mockPublication({
            crawlerId: crawler._id
        })
        try {
            await service.update(publication._id, {
                crawlerId: crawler._id,
                name: "New publication",
                url: "http://url.com"
            });
            failTest();
        } catch (err) {
            expect(err).instanceOf(ConflictError);
        }
    });
    it("Should throw an error if provided crawler is disabled", async () => {
        try {
            await service.update(new ObjectId(52), {
                crawlerId: new ObjectId(42),
                name: "entity name",
                url: "http://url.com"
            });
            failTest();
        } catch (err) {
            expect(err).instanceOf(NotFoundError);
        }
    });
    it("Should throw an error if provided data is invalid", async () => {
        const crawler = await mockCrawler();
        try {
            await service.update(new ObjectId(52), {
                crawlerId: crawler._id,
                name: null,
                url: null
            });
            failTest();
        } catch (err) {
            expect(err).instanceOf(ValidationError);
        }
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
        const crawler = await mockCrawler();
        try {
            await service.update(new ObjectId(4), {
                crawlerId: crawler._id,
                name: "New publication",
                url: "http://url.com"
            });
            failTest();
        } catch (err) {
            expect(err).instanceOf(NotFoundError);
        }
    });
})