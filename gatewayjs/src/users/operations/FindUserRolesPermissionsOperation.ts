import { Operation } from "../../generics/operations/operation";
import { IUserRoleRepository } from "../../user-roles/repositories/interfaces/user-role.repository.interface";

type IInput = string;
type IOutput = {
	roles: Set<string>;
	permissions: Set<string>;
};

export default class FindUserRolesPermissionsOperation extends Operation<
	IInput,
	IOutput
> {
	constructor(private userRoleRepository: IUserRoleRepository) {
		super();
	}
	async execute(data: string): Promise<IOutput> {
		return this.userRoleRepository.getUsersRoleAndPermissionNames(data);
	}
}
