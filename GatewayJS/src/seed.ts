import { MongoClient, ObjectId } from "mongodb";
import { acquireDbConnection } from "./setup";

let dbConnection: MongoClient;

async function seedAuthorization() {
  dbConnection = await acquireDbConnection();
  const db = dbConnection.db(process.env.MONGO_DB);
  // Create roles
  const normalRole = await db.collection("role").insertOne({
    name: "normal",
    active: true,
  });
  const adminRole = await db.collection("role").insertOne({
    name: "admin",
    active: true,
  });
  //Create CRUD permissions
  const permissions: string[] = [];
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
    ]
  ) {
    for (const action of ["create", "read", "update", "delete", "*"]) {
      permissions.push(`${entity}.${action}`);
    }
  }
  permissions.push("user.login", "user.register");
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
    permissions.filter((permission) => permission.endsWith(".*")).map((
      permission,
    ) => ({
      permissionId: permissionIds.get(permission),
      roleId: adminRole.insertedId,
      active: true,
    })),
  );
}
async function main() {
  await seedAuthorization();
}

main()
  .then(async () => {
    process.exit(0);
  })
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  });
