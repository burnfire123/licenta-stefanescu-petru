import { PrismaClient } from "@prisma/client";
import { PublicationService } from "../services/PublicationService";
import { acquireDbConnection } from "../setup";

describe('PublicationService', () => {
    let dbConnection: PrismaClient;
    let publicationService: PublicationService;
    const cleanup = async () => {
        await dbConnection.publication.deleteMany();
        await dbConnection.crawler.deleteMany();
        await dbConnection.user.deleteMany();

    };
    const mockData = async () => {
        return dbConnection.crawler.create({
            data: {
                type: "manual",
                active: true,
                user: {
                    create: {
                        firstName: "User",
                        lastName: "User",
                        status: "active",
                        username: "username"
                    }
                }
            }
        });
    }
    beforeAll(async () => {
        dbConnection = await acquireDbConnection();
        await cleanup();
        publicationService = new PublicationService(dbConnection);
    });
    afterEach(async () => {
        await cleanup();
    });
    describe('Create publication', () => {
        it('Should not have any publication before', async () => {
            const all = await publicationService.getAll();
            expect(all.length).toBe(0);
        });
        it("Should throw an error if provided crawler doesn't exist", async () => {
            await expect(publicationService.create({
                crawlerId: "abba",
                name: null,
                url: null,
                id: null,
                createdAt: null,
                updatedAt: null,
                description: null
            })).rejects.toBeTruthy();
        });
        it("Should throw an error if provided crawler is disabled", async () => {
            const crawler = await mockData();
            await expect(publicationService.create({
                crawlerId: crawler.id,
                name: null,
                url: null,
                id: null,
                createdAt: null,
                updatedAt: null,
                description: null
            })).rejects.toBeTruthy();
        });
        it("Should throw an error if provided data is invalid", async () => {
            const crawler = await mockData();
            await expect(publicationService.create({
                crawlerId: crawler.id,
                name: null,
                url: null,
                id: null,
                createdAt: null,
                updatedAt: null,
                description: null
            })).rejects.toBeTruthy();
        });
        it('Should create the publication if all data is valid', async () => {
            const crawler = await mockData();
            await expect(publicationService.create({
                crawlerId: crawler.id,
                name: "Adevarul",
                url: "https://www.adevarul.ro/",
                id: undefined,
                createdAt: undefined,
                updatedAt: undefined,
                description: ""
            })).resolves.toHaveProperty("id");
            const all = await publicationService.getAll();
            expect(all.length).toBe(1);
        });
    });
    describe('Update publication', () => {
        it("Should throw an error if provided data is invalid", async () => {
            const crawler = await mockData();
            await expect(publicationService.update("abba", {
                crawlerId: crawler.id,
                name: null,
                url: null,
                id: null,
                createdAt: null,
                updatedAt: null,
                description: null
            })).rejects.toBeTruthy();
        });
        it("Should throw an error if provided publication doesn't exist", async () => {
            const crawler = await mockData();
            await expect(publicationService.update("abba", {
                crawlerId: crawler.id,
                name: "Libertatea",
                url: "https://www.libertatea.ro/",
                id: null,
                createdAt: null,
                updatedAt: null,
                description: ""
            })).rejects.toBeTruthy();
        });
        it("Should update the publication", async () => {
            const crawler = await mockData();
            const publication = await dbConnection.publication.create({
                data: {
                    name: "Adevarul",
                    url: "https://www.adevarul.ro",
                    crawlerId: crawler.id
                }
            });
            await expect(publicationService.update(publication.id, {
                crawlerId: crawler.id,
                name: "Libertatea",
                url: "https://www.libertatea.ro/",
                id: undefined,
                createdAt: undefined,
                updatedAt: undefined,
                description: ""
            })).resolves.toHaveProperty("name", "Libertatea");
            const all = await publicationService.getAll();
            expect(all.length).toBe(1);
        });
    });
    describe('Find publication by id', () => {
        it("Should throw an error if no id is provided", async () => {
            await expect(publicationService.findById(undefined)).rejects.toBeTruthy();
        });
        it("Should throw an error if provided id doesn't exist", async () => {
            await expect(publicationService.findById("abba")).rejects.toBeTruthy();
        });
        it("Should find a publication along with its crawler and articles", async () => {
            const crawler = await mockData();
            const publication = await dbConnection.publication.create({
                data: {
                    name: "Adevarul",
                    url: "https://www.adevarul.ro",
                    crawlerId: crawler.id
                }
            });
            const results = await publicationService.findById(publication.id);
            expect(results).toHaveProperty("id", publication.id);
            expect(results).toHaveProperty("crawler");
            expect(results).toHaveProperty("articles");
        });
    });
    describe('Delete publication', () => {
        it("Should throw an error if no id is provided", async () => {
            await expect(publicationService.delete(undefined)).rejects.toBeTruthy();
        });
        it("Should throw an error if provided id doesn't exist", async () => {
            await expect(publicationService.findById("abba")).rejects.toBeTruthy();
        });
        it("Should delete a publication", async () => {
            const crawler = await mockData();
            const publication = await dbConnection.publication.create({
                data: {
                    name: "Adevarul",
                    url: "https://www.adevarul.ro",
                    crawlerId: crawler.id
                }
            });
            const results = await publicationService.delete(publication.id);
            expect(results).toHaveProperty("id", publication.id);
            await expect(publicationService.findById(publication.id)).rejects.toBeTruthy();
        });
    });
});