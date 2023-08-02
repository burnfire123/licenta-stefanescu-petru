import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, findOneById, getAll, mockTarget, mockTrainData, updateData } from "../utils";
import { acquireDbConnection } from "../../setup";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import { Entity, ServiceImpl, ServiceInterface, collections, entityName } from "./common";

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
		const { _id } = await mockTarget(dbConnection);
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
	it("Should delete from parent's children when deleting", async () => {
		const target = await mockTarget(dbConnection);
		const parentTarget = await mockTarget(dbConnection, {
			childrenIds: [target._id]
		});
		await updateData<Entity>(dbConnection, entityName, {
			_id: target._id,
			parentId: parentTarget._id
		});
		const result = await service.delete(target._id);
		try {
			expect(result?._id.equals(target._id)).to.be.true;
			expect((await getAll<Entity>(dbConnection, entityName)).length).to.eq(1);
			const newParent = await findOneById<Entity>(dbConnection, entityName, parentTarget._id);
			expect(newParent.childrenIds).to.exist;
			expect(newParent.childrenIds.length).to.eq(0);
			await service.delete(target._id);
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should delete from children's parents when deleting", async () => {
		const [{_id: targetChildId1}, {_id: targetChildId2}] = await Promise.all([mockTarget(dbConnection), mockTarget(dbConnection)]);
		const target = await mockTarget(dbConnection, {
			childrenIds: [targetChildId1, targetChildId2]
		});
		const result = await service.delete(target._id);
		try {
			expect(result?._id.equals(target._id)).to.be.true;
			expect((await getAll<Entity>(dbConnection, entityName)).length).to.eq(2);
			const newChildren = await Promise.all([findOneById<Entity>(dbConnection, entityName, targetChildId1), findOneById<Entity>(dbConnection, entityName, targetChildId2)]);
			for (const child of newChildren) {
				expect(child.parentId).to.be.null;
				expect(child.parentId).to.not.be.ok;
			}
			await service.delete(target._id);
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
});