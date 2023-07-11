import { PrismaClient } from "@prisma/client";
const dbConnection = new PrismaClient();
async function seedAuthorization() {
  // Create roles
  const [normalRole, adminRole] = await Promise.all(
    ["normal", "admin"].map((role) =>
      dbConnection.role.create({
        data: {
          name: role,
        },
      })
    ),
  );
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
      "crawlerConfig"
    ]
  ) {
    for (const action of ["create", "read", "update", "delete", "*"]) {
      permissions.push(`${entity}.${action}`);
    }
  }
  permissions.push("user.login", "user.register");
  const permissionIds: Map<string, string> = new Map();
  for (const permission of permissions) {
    const createdPermission = await dbConnection.permission.create({
      data: {
        name: permission,
      },
    });
    permissionIds.set(permission, createdPermission.id);
  }
  // Assign roles to permissions
  // To normal role
  await Promise.all(
    permissions
      .filter((permission) =>
        permission.includes(".read") || ["user.login"].includes(permission)
      )
      .map((permission) =>
        dbConnection.rolePermission.create({
          data: {
            permissionId: permissionIds.get(permission),
            roleId: normalRole.id,
          },
        })
      ),
  );
  // To admin role
  await Promise.all(
    permissions.filter((permission) => permission.endsWith(".*")).map((
      permission,
    ) =>
      dbConnection.rolePermission.create({
        data: {
          permissionId: permissionIds.get(permission),
          roleId: adminRole.id,
        },
      })
    ),
  );
}
async function main() {
  await seedAuthorization();
}

main()
  .then(async () => {
    await dbConnection.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await dbConnection.$disconnect();
    process.exit(1);
  });
