import { ChangeUserPasswordDto } from "../dto/change-user-password";
import { LoginUserDto } from "../dto/login-user";
import { RegisterUserDto } from "../dto/register-user";
import { User } from "../entities/user.entity";

export interface IUserService {
	register(data: RegisterUserDto): Promise<Omit<User, "passwords"> & { token: string }>;
	login(data: LoginUserDto): Promise<{ token: string }>;
	changePassword(data: ChangeUserPasswordDto): Promise<{ token: string }>;
	findUserByToken(token: string): Promise<Omit<User, "passwords"> & { roles: string[], permissions: string[] }>;
}