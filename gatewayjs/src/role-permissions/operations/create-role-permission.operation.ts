import Joi from "joi";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { Permission } from "../../permissions/entities/permission.entity";
import { IPermissionRepository } from "../../permissions/repositories/interfaces/permission.repository.interface";
import { Role } from "../../roles/entities/role.entity";
import { IRoleRepository } from "../../roles/repositories/interfaces/role.repository.interface";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { IRolePermissionRepository } from "../repositories/interfaces/role-permission.repository.interface";

type TInput = CreateRolePermissionDto;
type TOutput = RolePermission;

export class CreateRolePermissionOperation extends Operation<TInput, TOutput> {
	private readonly findRoleByIdOperation: FindByIdOperation<Role>;
	private readonly findPermissionByIdOperation: FindByIdOperation<Permission>;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	constructor(
		private readonly rolePermissionRepository: IRolePermissionRepository,
		roleRepository: IRoleRepository,
		permissionRepository: IPermissionRepository,
		rolePermissionJoiSchema: Joi.ObjectSchema,
	) {
		super();
		this.findRoleByIdOperation = new FindByIdOperation(roleRepository);
		this.findPermissionByIdOperation = new FindByIdOperation(permissionRepository);
		this.validateInputOperation = new ValidateInputOperation(rolePermissionJoiSchema);
	}
	async execute(data: TInput): Promise<TOutput> {
		await this.validateInputOperation.execute(data);
		const [role, permission] = await Promise.all([
			this.findRoleByIdOperation.execute(data.roleId),
			this.findPermissionByIdOperation.execute(data.permissionId),
		]);
		return this.rolePermissionRepository.create({
			active: data.active,
			permissionId: permission.id,
			roleId: role.id,
		});
	}

}