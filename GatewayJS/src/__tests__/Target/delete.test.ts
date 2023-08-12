import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, findOneById, getAll, mockTrainData, updateData } from "../utils";
import { acquireDbConnection } from "../../setup";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import { Entity, ServiceImpl, ServiceInterface, collections, entityName, mockEntity } from "./common";

describe("Delete target", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: ServiceInterface;
	before(async () => {
		mongoConnection = await acquireDbConnection();
		dbConnection = mongoConnection.db(process.env.MONGO_DB);
		service = new ServiceImpl(dbConnection);
	});
	after(async () => {
		return mongoConnection.close();
	});
	beforeEach(async () => {
		return cleanCollections(dbConnection, collections);
	});
	afterEach(async () => {
		return cleanCollections(dbConnection, collections);
	});
	it("Should throw an error if target is not found", async () => {
		try {
			await service.delete(new ObjectId(53));
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Shouldn't find the target if provided id is wrong", async () => {
		await mockTrainData(dbConnection);
		try {
			await service.delete(new ObjectId(53));
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should find the target if provided id is correct and delete it", async () => {
		const { _id } = await mockEntity(dbConnection);
		try {
			const result = await service.delete(_id);
			expect(result?._id.equals(_id)).to.be.true;
			expect((await getAll<Entity>(dbConnection, entityName)).length).to.eq(0);
			await service.delete(_id);
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should delete the relations from other targets too", async () => {
		const target = await mockEntity(dbConnection);
		const parentTarget = await mockEntity(dbConnection, {
			relations: [
				{
					otherId: target._id,
					active: true,
					data: null,
					kind: "parent"
				}
			]
		});
		const childTarget = await mockEntity(dbConnection, {
			relations: [
				{
					otherId: target._id,
					active: true,
					data: null,
					kind: "child"
				}
			]
		});
		await updateData<Entity>(dbConnection, entityName, {
			_id: target._id,
			relations: [
				{
					otherId: parentTarget._id,
					active: true,
					data: null,
					kind: "child"
				},
				{
					otherId: childTarget._id,
					active: true,
					data: null,
					kind: "parent"
				},
				
			]
		});
		const result = await service.delete(target._id);
		try {
			expect(result?._id.equals(target._id)).to.be.true;
			expect((await getAll<Entity>(dbConnection, entityName)).length).to.eq(2);
			const newParent = await findOneById<Entity>(dbConnection, entityName, parentTarget._id);
			expect(newParent).to.exist;
			expect(newParent.relations).to.exist;
			expect(newParent.relations.length).to.eq(0);
			const newChild = await findOneById<Entity>(dbConnection, entityName, childTarget._id);
			expect(newChild).to.exist;
			expect(newChild.relations).to.exist;
			expect(newChild.relations.length).to.eq(0);
			await service.delete(target._id);
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
});