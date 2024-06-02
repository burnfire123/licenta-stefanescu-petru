import { UnauthorizedException } from "@nestjs/common";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { IUserRoleRepository } from "../../user-roles/repositories/interfaces/user-role.repository.interface";
import FindUserByTokenOperation from "../../users/operations/find-user-by-token.operation";
import FindUserRolesPermissionsOperation from "../../users/operations/FindUserRolesPermissionsOperation";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { Operation } from "../../generics/operations/operation";
import { AuthorizeLearnerDto } from "../dto/authorize-learner/authorize-learner.dto";
import { Learner } from "../entities/learner.entity";
import { ILearnerRepository } from "../repositories/interfaces/learner.repository.interface";
import { User } from "../../users/entities/user.entity";
import { UserStatus } from "../../users/entities/user-status.entity";

type TInput = AuthorizeLearnerDto;
type TOutput = void;

export default class AuthorizeLearnerOperation extends Operation<
	TInput,
	TOutput
> {
	constructor(
		learnerRepository: ILearnerRepository,
		userRepository: IUserRepository,
		userRoleRepository: IUserRoleRepository,
	) {
		super();
		this.findLearnerByIdOperation = new FindByIdOperation(learnerRepository);
		this.findUserByTokenOperation = new FindUserByTokenOperation(userRepository);
		this.findUserRolesPermissionsOperation = new FindUserRolesPermissionsOperation(userRoleRepository);
	}
	private readonly findLearnerByIdOperation: FindByIdOperation<Learner>;
	private readonly findUserByTokenOperation: FindUserByTokenOperation;
	private findUserRolesPermissionsOperation: FindUserRolesPermissionsOperation;
	async execute(
		data: Partial<TInput>,
	): Promise<TOutput> {
		let learner: Learner;
		try {
			learner = await this.findLearnerByIdOperation.execute(data.learnerId);
		} catch {
			throw new UnauthorizedException({
				error: "Learner not found.",
				id: data.learnerId,
			});
		}
		if (!learner.active) {
			throw new UnauthorizedException({
				error: "Learner is disabled.",
				id: data.learnerId,
			});
		}
		if (learner.status !== "offline") {
			throw new UnauthorizedException({
				error: "Learner is already online",
				id: data.learnerId,
			});
		}
		let user: User;
		try {
			user = await this.findUserByTokenOperation.execute(data.token);
		} catch {
			throw new UnauthorizedException({
				error: "User not found",
				token: data.token,
			});
		}
		if (user.status !== UserStatus.active) {
			throw new UnauthorizedException({
				error: "User isn't active",
				id: user.id,
			});
		}
		let permissions: Set<string>;
		const noPermissionException = new UnauthorizedException({
			error: "User doesn't have the required permission",
			userId: user.id,
			permission: "learner.*",
		});
		try {
			({ permissions } = await this.findUserRolesPermissionsOperation.execute(
				user.id,
			));
		} catch {
			throw noPermissionException;
		}
		if (!permissions.has("learner.*")) {
			throw noPermissionException;
		}
		return;
	}
}
