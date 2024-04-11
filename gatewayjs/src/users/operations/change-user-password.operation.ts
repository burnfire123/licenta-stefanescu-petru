import FindUserPasswordOperation from "./find-user-password-operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import PasswordUtils from "../helpers/PasswordUtils";
import { Model } from "mongoose";
import { Operation } from "../../generics/operations/operation";
import { User } from "../entities/user.entity";
import { ChangeUserPasswordDto } from "../dto/change-user-password";
import { changeUserPasswordJoiSchema } from "../dto/change-user-password/joischema";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";

type TInput = ChangeUserPasswordDto;

type IOutput = { token: string };

export default class ChangeUserPasswordOperation extends Operation<
	TInput,
	IOutput
> {
	private readonly findUserPasswordOperation: FindUserPasswordOperation;
	constructor(private readonly userRepository: IUserRepository) {
		super();
		this.findUserPasswordOperation = new FindUserPasswordOperation(userRepository);
	}
	async execute(data: TInput): Promise<IOutput> {
		await changeUserPasswordJoiSchema.validateAsync(data, { abortEarly: false });
		const { userId } = await this.findUserPasswordOperation.execute({
			username: data.username,
			password: data.oldPassword,
		});
		PasswordUtils.validatePasswordString(data.oldPassword);
		PasswordUtils.validatePasswordString(data.newPassword);
		const token = await this.userRepository.addNewPasswordToUserAndReturnToken(userId, data.newPassword);
		return { token };
	}
}
