import { idJoiSchema } from "../../generics/joischemas/id.joischema";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { Permission } from "../../permissions/entities/permission.entity";
import { IPermissionRepository } from "../../permissions/repositories/interfaces/permission.repository.interface";
import { Role } from "../../roles/entities/role.entity";
import { IRoleRepository } from "../../roles/repositories/interfaces/role.repository.interface";
import { rolePermissionJoiSchema } from "../dto/role-permission.joischema";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { IRolePermissionRepository } from "../repositories/interfaces/role-permission.repository.interface";

type TInput = WithId<UpdateRolePermissionDto>;
type TOutput = RolePermission;

export class UpdateRolePermissionOperation extends Operation<TInput, TOutput> {
	private readonly findRoleByIdOperation: FindByIdOperation<Role>;
	private readonly findPermissionByIdOperation: FindByIdOperation<Permission>;
	constructor(
		private readonly rolePermissionRepository: IRolePermissionRepository,
		roleRepository: IRoleRepository,
		permissionRepository: IPermissionRepository
	) {
		super();
		this.findRoleByIdOperation = new FindByIdOperation(roleRepository);
		this.findPermissionByIdOperation = new FindByIdOperation(permissionRepository);
	}
	async execute(data: TInput): Promise<RolePermission> {
		await Promise.all([
			idJoiSchema.validateAsync(data.id, { abortEarly: false }),
			rolePermissionJoiSchema.validateAsync(data, { abortEarly: false }),
		]);
		const [role, permission] = await Promise.all([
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