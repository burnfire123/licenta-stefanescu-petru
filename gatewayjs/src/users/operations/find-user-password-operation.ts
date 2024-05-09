import bcrypt from "bcrypt";
import { ConflictException } from "@nestjs/common";
import { LoginUserDto } from "../dto/login-user";
import { UserPassword } from "../entities/user-password.entity";
import { Operation } from "../../generics/operations/operation";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";

type IInput = LoginUserDto;
type IOutput = UserPassword & { userId: string };

export default class FindUserPasswordOperation extends Operation<
	IInput,
	IOutput
> {
	constructor(private readonly userRepository: IUserRepository) {
		super();
	}
	async execute(data: IInput): Promise<IOutput> {
		const { username, password } = data;
		const loginError = new ConflictException({
			error: "LOGIN_ERROR",
		});
		const dbPassword = await this.userRepository.findUserActivePasswordByUsername(username);
		if (!dbPassword) {
			throw loginError;
		}
		if (!dbPassword.active) {
			throw loginError;
		}
		if (!bcrypt.compareSync(password, dbPassword.value)) {
			throw loginError;
		}
		return dbPassword;
	}
}
