import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { Permission } from "../entities/permission.entity";
import { IPermissionService } from "../services/permission.service.interface";
import { PermissionsService } from "../services/permissions.service";
import { IPermissionController } from "./permission.controller.interface";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { permissionSwaggerSchema } from "../schemas/swagger/permission.swagger.schema";

@Controller("permission")
@BasicSwaggerController()
export class PermissionsController extends CRUDController<Permission, CreatePermissionDto, UpdatePermissionDto> implements IPermissionController {
	constructor(
		@Inject(PermissionsService) permissionService: IPermissionService
	) {
		super(permissionService);
	}
	@Post()
	@ApiOkResponse({
		schema: permissionSwaggerSchema
	})
	create(@Body() data: CreatePermissionDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: permissionSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Permission not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: permissionSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Permission not found",
	})
	findById(@Param("id") id: string) {
		return super.findById(id);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: permissionSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: permissionSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Permission not found",
	})
	update(@Param("id") id: string, @Body() data: UpdatePermissionDto) {
		return super.update(id, data);
	}
}
