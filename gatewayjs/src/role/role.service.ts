import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Role } from "../models/Authorization";
import { IRoleService } from "./role.interface";

@Injectable()
export class RoleService extends CRUDService<Role> implements IRoleService {
  constructor(@InjectModel(Role.name) roleModel: Model<Role>) {
    super(roleModel);
  }
}
