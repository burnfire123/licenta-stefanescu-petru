import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Role, RoleDocument } from "../models/authorization/role";
import { RoleDTO, roleJoiSchema } from "../models/authorization/role/dto";
import { IRoleService } from "./role.interface";

@Injectable()
export class RoleService extends CRUDService<Role, RoleDocument, RoleDTO> implements IRoleService {
  constructor(@InjectModel(Role.name) roleModel: Model<RoleDocument>) {
    super(roleModel, roleJoiSchema);
  }
}
