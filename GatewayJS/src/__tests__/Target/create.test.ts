import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest } from "../utils";
import { acquireDbConnection } from "../../setup";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import { ServiceImpl, ServiceInterface, collections, mockEntity } from "./common";
import ValidationError from "../../models/errors/ValidationError";
import ConflictError from "../../models/errors/ConflictError";

describe("Create target", () => {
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
		await cleanCollections(dbConnection, collections);
	});
	afterEach(async () => {
		await cleanCollections(dbConnection, collections);
	});
	it("Should not create a target if provided parent doesn't exist", async () => {
		try {
			await service.create({
				name: "Target",
				type: "party",
				data: {},
				parentId: new ObjectId(1)
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should not create a target if any of the provided children don't exist", async () => {
		const childTarget = await mockEntity(dbConnection);
		try {
			await service.create({
				name: "Parent target",
				type: "party",
				data: {},
				childrenIds: [childTarget._id, new ObjectId(52)]
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should not create a target if provided data is invalid", async () => {
		try {
			await service.create({
				name: "",
				type: "",
				data: undefined
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should create a target if provided data is correct, even if neither parent or children aren't provided", async () => {
		try {
			const result = await service.create({
				name: "Target",
				type: "politician",
				data: {}
			});
			expect(result.name).eq("Target");
			expect(result.type).eq("politician");
		} catch (err) {
			failTest(false, err);
		}
	});
	it("Should create the target, and if it has parent id provided, it should update parent too", async () => {
		const oldParent = await mockEntity(dbConnection);
		try {
			const result = await service.create({
				name: "Target",
				type: "politician",
				data: undefined,
				parentId: oldParent._id
			});
			const newParent = await service.findById(oldParent._id);
			expect(newParent.childrenIds).to.exist;
			expect(newParent.childrenIds.find(id=>id.equals(result._id))).to.be.ok;
			expect(result.parentId.equals(oldParent._id)).to.be.true;
		} catch (err) {
			failTest(false, err);
		}
	});
	it("Should not create target if provided children already have a parent", async () => {
		const oldParent = await mockEntity(dbConnection);
		const oldChildren1 = await mockEntity(dbConnection, {
			parentId: oldParent._id
		});
		const oldChildren2 = await mockEntity(dbConnection, {
			parentId: oldParent._id
		});
		try {
			await service.create({
				name: "Target",
				type: "politician",
				data: undefined,
				childrenIds: [oldChildren1._id, oldChildren2._id]
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should create a target otherwise", async () => {
		const oldChildren1 = await mockEntity(dbConnection);
		const oldChildren2 = await mockEntity(dbConnection);
		try {
			const result = await service.create({
				name: "Target",
				type: "politician",
				data: undefined,
				childrenIds: [oldChildren1._id, oldChildren2._id]
			});
			expect(result.childrenIds.find(id => id.equals(oldChildren1._id))).to.exist;
			expect(result.childrenIds.find(id => id.equals(oldChildren2._id))).to.exist;
			const newChildren1 = await service.findById(oldChildren1._id);
			const newChildren2 = await service.findById(oldChildren2._id);
			expect(newChildren1.parentId).to.exist;
			expect(newChildren2.parentId).to.exist;
			expect(newChildren1.parentId.equals(result._id)).to.be.true;
			expect(newChildren2.parentId.equals(result._id)).to.be.true;
		} catch (err) {
			console.error(err);
			failTest(false, err);
		}
	});
});