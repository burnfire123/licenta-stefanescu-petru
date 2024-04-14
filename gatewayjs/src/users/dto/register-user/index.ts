import { UserStatus } from "../../entities/user-status.entity";

export class RegisterUserDto {
	firstName: string;
	lastName: string;
	username: string;
	password: string;
	roleId: string;
	status?: typeof UserStatus;
}
