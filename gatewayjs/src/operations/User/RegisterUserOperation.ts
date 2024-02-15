import { Operation } from "../Operation";
import PasswordUtils from "./PasswordUtils";
import FindByIdOperation from "../FindByIdOperation";
import { ConflictException } from "@nestjs/common";
import { Model } from "mongoose";
import { User } from "../../models/user";
import { Role } from "../../models/authorization/role";
import { UserRole } from "../../models/userrole";
import { UserStatus } from "../../models/user/UserStatus";
import { RegisterUserDTO } from "../../models/user/RegisterUserDTO";

type IInput = RegisterUserDTO;

type IOutput = User & { token: string };

export default class RegisterUserOperation extends Operation<IInput, IOutput> {
  private passwordUtils: PasswordUtils;
  private findRoleByIdOperation: FindByIdOperation<Role> =
    new FindByIdOperation(this.roleModel);
  private findUserByIdOperation: FindByIdOperation<User> =
    new FindByIdOperation(this.userModel);
  constructor(
    private readonly userModel: Model<User>,
    private readonly roleModel: Model<Role>,
    private readonly userRoleModel: Model<UserRole>,
  ) {
    super();
    this.passwordUtils = new PasswordUtils();
  }
  async execute(data: IInput): Promise<IOutput> {
    const { firstName, lastName, password, username, roleId } = data;
    const user = await this.userModel.findOne({
      username,
    });
    if (user) {
      throw new ConflictException({
        error: "User having this username already exists.",
        username,
      });
    }
    const role = await this.findRoleByIdOperation.execute(roleId);
    if (!role.active) {
      throw new ConflictException({
        entity: "role",
        error: "Provided role is disabled.",
        roleId: role.id,
      });
    }
    const token = this.passwordUtils.generateToken();
    const { id: createdUserId } = await this.userModel.create({
      firstName,
      lastName,
      username,
      status: UserStatus.active,
      passwords: [
        {
          value: this.passwordUtils.generatePasswordHash(password),
          token,
          active: true,
        },
      ],
    });
    await this.userRoleModel.create({
      role: role.id,
      user: createdUserId,
      active: true,
    });
    const dbUser = (await this.findUserByIdOperation.execute(createdUserId)).toObject();
    delete dbUser.passwords;
    return { ...dbUser, token };
  }
}
