import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { RolePermissionService } from "../services/role-permission.service";
import { IRolePermissionService } from "../services/role-permission.service.interface";
import { IRolePermissionController } from "./role-permission.controller.interface";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { rolePermissionSwaggerSchema } from "../schemas/swagger/role-permission.joi.schema";

@Controller("rolePermission")
@BasicSwaggerController()
export class RolePermissionController
	extends CRUDController<
		RolePermission,
		CreateRolePermissionDto,
		UpdateRolePermissionDto
	>
	implements IRolePermissionController {
	constructor(@Inject(RolePermissionService) service: IRolePermissionService) {
		super(service);
	}
	@Post()
	@ApiOkResponse({
		schema: rolePermissionSwaggerSchema
	})
	create(@Body() data: CreateRolePermissionDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: rolePermissionSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Role permission assignment not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: rolePermissionSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Role permission assignment not found",
	})
	findById(@Param("id") id: string) {
		return super.findById(id);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: rolePermissionSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: rolePermissionSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Role permission assignment not found",
	})
	update(@Param("id") id: string, @Body() data: UpdateRolePermissionDto) {
		return super.update(id, data);
	}
}
