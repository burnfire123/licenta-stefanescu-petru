import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, findOneById, updateData} from "../utils";
import { acquireDbConnection } from "../../setup";
import { ServiceImpl, ServiceInterface, collections, entityName, mockEntity } from "./common";
import ValidationError from "../../models/errors/ValidationError";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import { Target } from "../../models/Target";
import ConflictError from "../../models/errors/ConflictError";


describe("Update target", () => {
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
	it("Should not update the target if it doesn't exist", async () => {
		try {
			await service.update(new ObjectId, {
				name: "Target",
				type: "party",
				data: {},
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
	it("Should not create a target if any provided target relation doesn't exist", async () => {
		const target = await mockEntity(dbConnection);
		try {
			await service.update(target._id, {
				name: "Target",
				type: "party",
				data: {},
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
	it("Should not update a target if provided data is invalid", async () => {
		const target = await mockEntity(dbConnection);
		try {
			await service.update(target._id, {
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
	it("Should update a target if provided data is correct, even if no relations are provided", async () => {
		const target = await mockEntity(dbConnection);
		try {
			const result = await service.update(target._id, {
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
	it("Should not update the target if it would make it have a relation with itself directly", async () => {
		const target = await mockEntity(dbConnection);
		try {
			await service.update(target._id, {
				name: "Target",
				type: "politician",
				data: {},
				aliases: [],
				occurrences: [],
				relations: [
					{
						active: true,
						data: {},
						kind: "parent",
						otherId: target._id
					}
				]
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should not update the target if it would create a cyclic dependency", async () => {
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
			await service.update(target1._id, {
				...target1,
				relations: [
					{
						active: true,
						data: {},
						kind: "parent",
						otherId: target3._id
					}
				]
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should update the target, but if it has relations that don't exist anymore, they should be removed from corresponding targets too", async () => {
		const target = await mockEntity(dbConnection);
		const oldChild = await mockEntity(dbConnection, {
			relations: [
				{
					active: true,
					data: {},
					kind: "child",
					otherId: target._id
				}
			]
		});
		await updateData<Target>(dbConnection, entityName, {
			...target,
			relations: [
				{
					active: true,
					data: {},
					kind: "parent",
					otherId: oldChild._id
				}
			]
		});
		const newChild = await mockEntity(dbConnection);
		try {
			const result = await service.update(target._id, {
				...target,
				relations: [
					{
						active: true,
						data: {},
						kind: "parent",
						otherId: newChild._id
					}
				]
			});
			expect(result.relations.length).to.eq(1);
			expect(result.relations.at(0).otherId.equals(newChild._id)).to.be.true;
			const updatedOldChild = await findOneById<Target>(dbConnection, entityName, oldChild._id);
			expect(updatedOldChild.relations.length).to.eq(0);
			const updatedNewChild = await findOneById<Target>(dbConnection, entityName, newChild._id);
			expect(updatedNewChild.relations.length).to.eq(1);
			expect(updatedNewChild.relations.at(0).otherId.equals(result._id)).to.be.true;
		} catch (err) {
			failTest(false, err);
		}
	});
	it("Should update the target, and if it has relations provided, it should also update targets from the relation", async () => {
		const childTarget = await mockEntity(dbConnection, {
			name: "Child target"
		});
		const parentTarget = await mockEntity(dbConnection, {
			name: "Parent target"
		});
		const target = await mockEntity(dbConnection, {
			name: "Current target"
		});
		try {
			const newTarget = await service.update(target._id, {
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
			expect(newTarget.relations.length).to.eq(2);
			const newParent = await findOneById<Target>(dbConnection, entityName, parentTarget._id);
			expect(newParent.relations.length).to.eq(1);
			const newChild = await findOneById<Target>(dbConnection, entityName, childTarget._id);
			expect(newChild.relations.length).to.eq(1);
		} catch (err) {
			failTest(false, err);
		}
	});
});