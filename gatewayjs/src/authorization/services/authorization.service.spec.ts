import { Test, TestingModule } from "@nestjs/testing";
import { databaseConfig } from "../../../configs/test/test.database.config";
import { commonModuleImports } from "../../models/constants";
import {
  cleanCollections,
  mockRole,
  mockRolePermission,
  mockUser,
  mockUserRole,
} from "../../utils/test/testUtils";
import { AuthorizationService } from "./authorization.service";
import { Connection } from "mongoose";
import { getConnectionToken } from "@nestjs/mongoose";
import {
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import PasswordUtils from "../../operations/User/PasswordUtils";
import { UserStatus } from "../../models/user/UserStatus";

describe("AuthorizationService", () => {
  let service: AuthorizationService;
  let connection: Connection;
  const passwordUtils = new PasswordUtils();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthorizationService],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
    }).compile();

    service = module.get<AuthorizationService>(AuthorizationService);
    connection = module.get<Connection>(getConnectionToken());
  });

  afterAll(async () => {
    await connection.close();
  });
  beforeEach(async () => {
    await cleanCollections(Object.values(connection.models));
  });
  afterEach(async () => {
    await cleanCollections(Object.values(connection.models));
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("Authorize HTTP action", () => {
    it("Should throw an error if no token is provided", async () => {
      await expect(service.authorizeAction("", "route.name")).rejects.toThrow(
        ConflictException,
      );
    });
    it("Should throw an error if provided token doesn't exist", async () => {
      await expect(
        service.authorizeAction(passwordUtils.generateToken(), "route.name"),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if no route name is provided", async () => {
      const user = await mockUser(connection);
      await expect(
        service.authorizeAction(user.passwords.at(-1).token, null),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided user isn't active", async () => {
      const user = await mockUser(connection, {
        status: UserStatus.disabled,
      });
      await expect(
        service.authorizeAction(user.passwords.at(-1).token, "route.name"),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided token exists, but the associated password isn't active", async () => {
      const user = await mockUser(connection, {
        passwords: [
          {
            active: false,
            token: passwordUtils.generateToken(),
            value: passwordUtils.generatePasswordHash("password"),
          },
        ],
      });
      await expect(
        service.authorizeAction(user.passwords.at(-1).token, "route.name"),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if user doesn't have any permissions", async () => {
      const user = await mockUser(connection);
      await expect(
        service.authorizeAction(user.passwords.at(-1).token, "route.name"),
      ).rejects.toThrow(NotFoundException);
    });
    it("Shouldn't authorize for non existent permission", async () => {
      const rolePermission = await mockRolePermission(connection, null, null, {
        name: "resource.create",
      });
      const user = await mockUser(connection);
      await mockUserRole(connection, {
        user,
        role: rolePermission.role,
      });
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource.delete",
        ),
      ).rejects.toThrow(UnauthorizedException);
    });
    it("Shouldn't authorize for a permission that this user doesn't have acces", async () => {
      const roleThatUserHasAccess = await mockRole(connection);
      const roleThatUserHasNoAccess = await mockRole(connection);
      await Promise.all([
        mockRolePermission(
          connection,
          {
            role: roleThatUserHasAccess,
          },
          null,
          {
            name: "resource.create",
          },
        ),
        mockRolePermission(
          connection,
          {
            role: roleThatUserHasAccess,
          },
          null,
          {
            name: "resource.update",
          },
        ),
        mockRolePermission(
          connection,
          {
            role: roleThatUserHasNoAccess,
          },
          null,
          {
            name: "resource.delete",
          },
        ),
      ]);
      const user = await mockUser(connection);
      await mockUserRole(connection, {
        user,
        role: roleThatUserHasAccess,
      });
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource.delete",
        ),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource.create",
        ),
      ).resolves.toBeUndefined();
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource.update",
        ),
      ).resolves.toBeUndefined();
    });
    it("Should authorize for resource.* permissions, and should detect plural versions of the resource", async () => {
      const role = await mockRole(connection);
      await mockRolePermission(
        connection,
        {
          role,
        },
        null,
        {
          name: "resource1.*",
        },
      );
      const user = await mockUser(connection);
      await mockUserRole(connection, {
        user,
        role,
      });
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource2.create",
        ),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource2.anyAction",
        ),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.authorizeAction(user.passwords.at(-1).token, "/resource2s"),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource1.create",
        ),
      ).resolves.toBeUndefined();
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource1.anyAction",
        ),
      ).resolves.toBeUndefined();
      await expect(
        service.authorizeAction(user.passwords.at(-1).token, "/resource1s"),
      ).resolves.toBeUndefined();
    });
    it("Should authorize for full permission name", async () => {
      const role = await mockRole(connection);
      await mockRolePermission(
        connection,
        {
          role,
        },
        null,
        {
          name: "resource1.action",
        },
      );
      const user = await mockUser(connection);
      await mockUserRole(connection, {
        user,
        role,
      });
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource2.create",
        ),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource1.create",
        ),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource2.action",
        ),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource1.action",
        ),
      ).resolves.toBeUndefined();
    });
    it("Should authorize for permissions acquired from HTTP verb. Example: POST /resource becomes resource.create", async () => {
      const user = await mockUser(connection);
      const rolePermission = await mockRolePermission(connection, null, null, {
        name: "resource.create",
      });
      await mockUserRole(connection, {
        user,
        role: rolePermission.role,
      });
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource",
          "DELETE",
        ),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.authorizeAction(
          user.passwords.at(-1).token,
          "/resource",
          "POST",
        ),
      ).resolves.toBeUndefined();
    });
  });
});
