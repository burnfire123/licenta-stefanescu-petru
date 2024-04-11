import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import {
	Permission,
	PermissionDocument,
} from "../../models/authorization/permission";
import {
	PermissionDTO,
	permissionJoiSchema,
} from "../../models/authorization/permission/dto";
import { IPermissionService } from "./permission.interface";

@Injectable()
export class PermissionService
	extends CRUDService<Permission, PermissionDocument, PermissionDTO>
	implements IPermissionService
{
	constructor(
		@InjectModel(Permission.name) permissionModel: Model<PermissionDocument>,
	) {
		super(permissionModel, permissionJoiSchema);
	}
}
