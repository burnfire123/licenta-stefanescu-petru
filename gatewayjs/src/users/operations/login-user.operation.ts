import { Operation } from "../../generics/operations/operation";
import { LoginUserDto } from "../dto/login-user";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";
import FindUserPasswordOperation from "./find-user-password-operation";

type TInput = LoginUserDto;

type TOutput = { token: string };

export default class LoginUserOperation extends Operation<TInput, TOutput> {
	private findUserPasswordOperation: FindUserPasswordOperation;
	constructor(userRepository: IUserRepository) {
		super();
		this.findUserPasswordOperation =
			new FindUserPasswordOperation(userRepository);
	}
	async execute(data: TInput): Promise<TOutput> {
		const currentPassword = await this.findUserPasswordOperation.execute(data);
		return {
			token: currentPassword.token,
		};
	}
}
