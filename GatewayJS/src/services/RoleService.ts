import { Db } from "mongodb";
import { Role } from "../models/Authorization";
import { CRUDService, ICRUDService } from "./CRUDService";
import { Injectable } from "@nestjs/common";

export interface IRoleService extends ICRUDService<Role> {
}

@Injectable()
export class RoleService extends CRUDService<Role> implements IRoleService {
	constructor(dbConnection: Db) {
		super(dbConnection, "role", {
			name: {
				presence: true,
				type: "string",
			},
		}, {
			permissions: true,
		});
	}
}
