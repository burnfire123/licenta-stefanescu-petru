import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Target, TargetDocument } from "../models/target";
import { TargetDTO } from "../models/target/dto";

export interface ITargetService extends ICRUDService<Target, TargetDocument, TargetDTO> {}
