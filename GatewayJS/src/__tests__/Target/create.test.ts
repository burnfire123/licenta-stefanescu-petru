import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, updateData } from "../utils";
import { acquireDbConnection } from "../../setup";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import { ServiceImpl, ServiceInterface, collections, entityName, mockEntity } from "./common";
import ValidationError from "../../models/errors/ValidationError";
import { findOneById } from "../utils";
import { Target } from "../../models/Target";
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
	it("Should not create a target if any provided target relation doesn't exist", async () => {
		try {
			await service.create({
				name: "Target",
				type: "party",
				data: undefined,
				aliases: [],
				occurrences: [],
				relations: [{
					otherId: new ObjectId,
					active: true,
					data: undefined,
					kind: "parent"
				}]
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should not create a target if provided data is invalid", async () => {
		try {
			await service.create({
				name: null,
				type: null,
				data: undefined,
				aliases: null,
				occurrences: null,
				relations: null
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should create a target if provided data is correct, even if no relations are provided", async () => {
		try {
			const result = await service.create({
				name: "Target",
				type: "politician",
				data: {},
				aliases: [],
				occurrences: [],
				relations: []
			});
			expect(result.name).eq("Target");
			expect(result.type).eq("politician");
		} catch (err) {
			failTest(false, err);
		}
	});
	it("Should create the target, and if it has relations provided, it should also update targets from the relation", async () => {
		const childTarget = await mockEntity(dbConnection, {
			name: "Child target"
		});
		const parentTarget = await mockEntity(dbConnection, {
			name: "Parent target"
		});
		try {
			const target = await service.create({
				name: "Current target",
				type: "politician",
				data: {},
				aliases: [],
				occurrences: [],
				relations: [{
					otherId: parentTarget._id,
					active: true,
					data: undefined,
					kind: "child"
				}, {
					otherId: childTarget._id,
					active: true,
					data: undefined,
					kind: "parent"
				}]
			});
			expect(target.relations.length).to.eq(2);
			const newParent = await findOneById<Target>(dbConnection, "target", parentTarget._id);
			expect(newParent.relations.length).to.eq(1);
			expect(newParent.relations[0].kind).to.eq("parent");
			const newChild = await findOneById<Target>(dbConnection, "target", childTarget._id);
			expect(newChild.relations.length).to.eq(1);
			expect(newChild.relations[0].kind).to.eq("child");
		} catch (err) {
			failTest(false, err);
		}
	});
	it("Should not create the target if it would create a cyclic dependency", async () => {
		const target1 = await mockEntity(dbConnection);
		const target2 = await mockEntity(dbConnection, {
			relations: [
				{
					active: true,
					kind: "parent",
					otherId: target1._id,
					data: {}
				}
			]
		});
		const target3 = await mockEntity(dbConnection, {
			relations: [
				{
					active: true,
					kind: "parent",
					otherId: target2._id,
					data: {}
				}
			]
		});
		await updateData<Target>(dbConnection, entityName, {
			...target1,
			relations: [
				{
					active: true,
					kind: "child",
					otherId: target2._id,
					data: {}
				}
			]
		});
		await updateData<Target>(dbConnection, entityName, {
			...target2,
			relations: [
				{
					active: true,
					kind: "child",
					otherId: target3._id,
					data: {}
				}
			]
		});
		try {
			await service.create({
				relations: [
					{
						active: true,
						data: {},
						kind: "parent",
						otherId: target3._id
					},
					{
						active: true,
						data: {},
						kind: "parent",
						otherId: target1._id
					}
				],
				name: "Target",
				type: "party",
				data: {},
				aliases: [],
				occurrences: []
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
});