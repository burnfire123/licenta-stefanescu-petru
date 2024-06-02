import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { Operation } from "../../generics/operations/operation";
import { LoginUserDto } from "../dto/login-user";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";
import FindUserPasswordOperation from "./find-user-password-operation";
import { loginUserJoiSchema } from "../schemas/joi/login-user.joi.schema";

type TInput = LoginUserDto;

type TOutput = { token: string };

export default class LoginUserOperation extends Operation<TInput, TOutput> {
	private findUserPasswordOperation: FindUserPasswordOperation;
	private validateInputOperation: ValidateInputOperation<TInput>;
	constructor(userRepository: IUserRepository) {
		super();
		this.findUserPasswordOperation =
			new FindUserPasswordOperation(userRepository);
		this.validateInputOperation = new ValidateInputOperation(loginUserJoiSchema);
	}
	async execute(data: TInput): Promise<TOutput> {
		await this.validateInputOperation.execute(data);
		const currentPassword = await this.findUserPasswordOperation.execute(data);
		return {
			token: currentPassword.token,
		};
	}
}
