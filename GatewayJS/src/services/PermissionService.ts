import { Db } from "mongodb";
import { Permission } from "../models/Authorization";
import { CRUDService, ICRUDService } from "./CRUDService";
import { Injectable } from "@nestjs/common";

export interface IPermissionService extends ICRUDService<Permission> {
}

@Injectable()
export class PermissionService extends CRUDService<Permission>
	implements IPermissionService {
	constructor(dbConnection: Db) {
		super(dbConnection, "permission", {
			name: {
				presence: true,
				type: "string",
			},
		}, { roles: true });
	}
}
