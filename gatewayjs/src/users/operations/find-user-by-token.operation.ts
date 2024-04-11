import { ConflictException, NotFoundException } from "@nestjs/common";
import { Model } from "mongoose";
import { Operation } from "../../generics/operations/operation";
import { User } from "../entities/user.entity";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";

type IInput = string;
type IOutput = User;

export default class FindUserByTokenOperation extends Operation<
	IInput,
	IOutput
> {
	private findUserByIdOperation: FindByIdOperation<User> =
		new FindByIdOperation(this.userRepository);
	constructor(private readonly userRepository: IUserRepository) {
		super();
	}
	async execute(data: string): Promise<IOutput> {
		if (!data) {
			throw new ConflictException({
				entity: "user",
				error: "No token provided",
			});
		}
		const results = await this.userRepository.findUserByToken(data);
		if (!results) {
			throw new NotFoundException({
				entity: "user",
				token: data,
			});
		}
		const { id: userId } = results;
		return this.findUserByIdOperation.execute(userId);
	}
}
