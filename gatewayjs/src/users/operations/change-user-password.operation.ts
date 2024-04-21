import FindUserPasswordOperation from "./find-user-password-operation";
import PasswordUtils from "../helpers/PasswordUtils";
import { Operation } from "../../generics/operations/operation";
import { ChangeUserPasswordDto } from "../dto/change-user-password";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import Joi from "joi";

type TInput = ChangeUserPasswordDto;

type IOutput = { token: string };

export default class ChangeUserPasswordOperation extends Operation<
	TInput,
	IOutput
> {
	private readonly findUserPasswordOperation: FindUserPasswordOperation;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	constructor(private readonly userRepository: IUserRepository, changeUserPasswordJoiSchema: Joi.ObjectSchema) {
		super();
		this.findUserPasswordOperation = new FindUserPasswordOperation(userRepository);
		this.validateInputOperation = new ValidateInputOperation(changeUserPasswordJoiSchema);
	}
	async execute(data: TInput): Promise<IOutput> {
		await this.validateInputOperation.execute(data);
		const { userId } = await this.findUserPasswordOperation.execute({
			username: data.username,
			password: data.oldPassword,
		});
		PasswordUtils.validatePasswordString(data.oldPassword);
		PasswordUtils.validatePasswordString(data.newPassword);
		await this.userRepository.deactivateAllUserPasswords(userId);
		const token = await this.userRepository.addNewPasswordToUserAndReturnToken(userId, data.newPassword);
		return { token };
	}
}
