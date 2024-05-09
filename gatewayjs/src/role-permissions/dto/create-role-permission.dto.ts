export class CreateRolePermissionDto {
	active?: boolean = true;
	roleId: string;
	permissionId: string;
}
