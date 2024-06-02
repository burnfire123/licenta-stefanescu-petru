import {
	Body,
	Controller, Delete, Get, Inject,
	Param,
	Post,
	Put,
} from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateRoleDto } from "../dto/create-role.dto";
import { UpdateRoleDto } from "../dto/update-role.dto";
import { Role } from "../entities/role.entity";
import { IRoleService } from "../services/role.service.interface";
import { RoleService } from "../services/roles.service";
import { IRoleController } from "./role.controller.interface";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { roleSwaggerSchema } from "../schemas/swagger/role.swagger.schema";

@Controller("role")
@BasicSwaggerController()
export class RoleController
	extends CRUDController<Role, CreateRoleDto, UpdateRoleDto>
	implements IRoleController {
	constructor(@Inject(RoleService) service: IRoleService) {
		super(service);
	}
	@Post()
	@ApiOkResponse({
		schema: roleSwaggerSchema
	})
	create(@Body() data: CreateRoleDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: roleSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Role not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: roleSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Role not found",
	})
	findById(@Param("id") id: string) {
		return super.findById(id);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: roleSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: roleSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Role not found",
	})
	update(@Param("id") id: string, @Body() data: UpdateRoleDto) {
		return super.update(id, data);
	}
}