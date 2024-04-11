import { ICreateRepository } from "../../../generics/repositories/interfaces/createrepository.interface";
import { IFindByIdRepository } from "../../../generics/repositories/interfaces/findbyidrepository.interface";
import { RegisterUserDto } from "../../dto/register-user";
import { UserPassword } from "../../entities/user-password.entity";
import { User } from "../../entities/user.entity";

export interface IUserRepository extends ICreateRepository<RegisterUserDto, User>, IFindByIdRepository<User> {
	findByUsername(username: string): Promise<User>;
	deactivateAllUserPasswords(userId: string): Promise<void>;
	addNewPasswordToUserAndReturnToken(userId: string, password: string): Promise<string>;
	findUserActivePasswordByUsername(username: string): Promise<UserPassword & { userId: string }>;
	findUserByToken(token: string): Promise<User>;
}
