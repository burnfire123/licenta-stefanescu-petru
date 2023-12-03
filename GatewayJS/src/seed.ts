import { Db, MongoClient, ObjectId, WithId } from "mongodb";
import { acquireDbConnection } from "./setup";
import { UserService } from "./services/UserService";
import { Role } from "./models/Authorization";
import { User } from "./models/User";
import { Crawler } from "./models/Crawler";

let dbConnection: MongoClient;
let db: Db;

async function seedAuthorization() {
	// Create roles
	const normalRole = await db.collection("role").insertOne({
		name: "normal",
		active: true,
	});
	const adminRole = await db.collection("role").insertOne({
		name: "admin",
		active: true,
	});
	const disabledAdminRole = await db.collection("role").insertOne({
		name: "admin",
		active: false,
	});
	//Create CRUD permissions
	const permissions: string[] = [
		"user.login",
		"user.register",
		"apply.filter",
		"apply.filters",
	];
	for (
		const entity of [
			"publication",
			"article",
			"crawler",
			"contentFilterRule",
			"rejectedContent",
			"user",
			"permission",
			"role",
			"crawlerConfig",
			"trainData",
			"target",
			"learner"
		]
	) {
		for (const action of ["create", "read", "update", "delete", "*"]) {
			permissions.push(`${entity}.${action}`);
		}
	}
	const permissionIds: Map<string, ObjectId> = new Map();
	for (const permission of permissions) {
		const createdPermission = await db.collection("permission").insertOne({
			name: permission,
			active: true,
		});
		permissionIds.set(permission, createdPermission.insertedId);
	}
	// Assign roles to permissions
	// To normal role
	await db.collection("rolePermission").insertMany(
		permissions
			.filter((permission) =>
				permission.includes(".read") || ["user.login"].includes(permission)
			)
			.map((permission) => ({
				permissionId: permissionIds.get(permission),
				roleId: normalRole.insertedId,
				active: true,
			})),
	);
	// To admin role
	await db.collection("rolePermission").insertMany(
		permissions.map((
			permission,
		) => ({
			permissionId: permissionIds.get(permission),
			roleId: adminRole.insertedId,
			active: true,
		})),
	);
	// To disabled admin role
	await db.collection("rolePermission").insertMany(
		permissions.map((
			permission,
		) => ({
			permissionId: permissionIds.get(permission),
			roleId: disabledAdminRole.insertedId,
			active: true,
		})),
	);
}
async function seedUser() {
	const { _id: adminRoleId } = await db.collection<Role>("role").findOne({
		name: "admin",
	});
	const userService = new UserService(db);
	return userService.register({
		firstName: "Admin",
		lastName: "User",
		username: "adminuser",
		password: "12345678",
		roleId: adminRoleId,
	});
}
async function seedCrawler(user: WithId<User>) {
	await db.collection<Crawler>("crawler").insertOne({
		active: true,
		type: "manual",
		userId: user._id,
		publications: undefined,
		configs: undefined
	});
}
async function main() {
	dbConnection = await acquireDbConnection();
	db = dbConnection.db(process.env.MONGO_DB);
	await seedAuthorization();
	const user = await seedUser();
	await seedCrawler(user);
}

main()
	.then(async () => {
		process.exit(0);
	})
	.catch(async (e) => {
		console.error(e);
		process.exit(1);
	});
