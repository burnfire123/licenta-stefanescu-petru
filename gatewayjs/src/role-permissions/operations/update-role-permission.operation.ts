import Joi from "joi";
import { ValidateIdOperation } from "../../generics/operations/validation/validate-id.operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { Permission } from "../../permissions/entities/permission.entity";
import { IPermissionRepository } from "../../permissions/repositories/interfaces/permission.repository.interface";
import { Role } from "../../roles/entities/role.entity";
import { IRoleRepository } from "../../roles/repositories/interfaces/role.repository.interface";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { IRolePermissionRepository } from "../repositories/interfaces/role-permission.repository.interface";

type TInput = WithId<UpdateRolePermissionDto>;
type TOutput = RolePermission;

export class UpdateRolePermissionOperation extends Operation<TInput, TOutput> {
	private readonly findRoleByIdOperation: FindByIdOperation<Role>;
	private readonly findPermissionByIdOperation: FindByIdOperation<Permission>;
	private readonly validateIdOperation: ValidateIdOperation;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	private readonly findByIdOperation: FindByIdOperation<RolePermission>;
	constructor(
		private readonly rolePermissionRepository: IRolePermissionRepository,
		roleRepository: IRoleRepository,
		permissionRepository: IPermissionRepository,
		rolePermissionJoiSchema: Joi.ObjectSchema,
	) {
		super();
		this.findRoleByIdOperation = new FindByIdOperation(roleRepository);
		this.findPermissionByIdOperation = new FindByIdOperation(permissionRepository);
		this.validateIdOperation = new ValidateIdOperation();
		this.validateInputOperation = new ValidateInputOperation(rolePermissionJoiSchema);
		this.findByIdOperation = new FindByIdOperation(rolePermissionRepository);
	}
	async execute(data: TInput): Promise<RolePermission> {
		await Promise.all([
			this.validateIdOperation.execute(data.id),
			this.validateInputOperation.execute(data),
		]);
		const [rolePermission, role, permission] = await Promise.all([
			this.findByIdOperation.execute(data.id),
			this.findRoleByIdOperation.execute(data.roleId),
			this.findPermissionByIdOperation.execute(data.permissionId),
		]);
		return this.rolePermissionRepository.update(data.id, {
			active: data.active,
			permissionId: permission.id,
			roleId: role.id,
		});
	}

}