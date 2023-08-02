import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, mockTarget} from "../utils";
import { acquireDbConnection } from "../../setup";
import { ServiceImpl, ServiceInterface, collections } from "./common";
import ValidationError from "../../models/errors/ValidationError";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import ConflictError from "../../models/errors/ConflictError";


describe("Update train data", () => {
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
	it("Should not update a target if provided parent doesn't exist", async () => {
		const target = await mockTarget(dbConnection);
		try {
			await service.update(target._id, {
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
	it("Should not update a target if any of the provided children don't exist", async () => {
		const childTarget = await mockTarget(dbConnection);
		const target = await mockTarget(dbConnection);
		try {
			await service.update(target._id, {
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
	it("Should not update a target if provided data is invalid", async () => {
		const target = await mockTarget(dbConnection);
		try {
			await service.update(target._id, {
				name: "",
				type: "",
				data: undefined
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should update a target if provided data is correct, even if neither parent or children aren't provided", async () => {
		const target = await mockTarget(dbConnection);
		try {
			const result = await service.update(target._id, {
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
	it("Should update the target, and if it has parent id provided, it should update parent too", async () => {
		const oldParent = await mockTarget(dbConnection);
		const target = await mockTarget(dbConnection);
		try {
			const result = await service.update(target._id, {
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
	it("Should not update target if provided children already have a parent", async () => {
		const oldParent = await mockTarget(dbConnection);
		const oldChildren1 = await mockTarget(dbConnection, {
			parentId: oldParent._id
		});
		const oldChildren2 = await mockTarget(dbConnection, {
			parentId: oldParent._id
		});
		const target = await mockTarget(dbConnection);
		try {
			await service.update(target._id, {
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
	it("Should update a target otherwise", async () => {
		const oldChildren1 = await mockTarget(dbConnection);
		const oldChildren2 = await mockTarget(dbConnection);
		const target = await mockTarget(dbConnection);
		try {
			const result = await service.update(target._id, {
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
			failTest(false, err);
		}
	});
});