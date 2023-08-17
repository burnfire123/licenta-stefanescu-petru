import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Target } from "../models/Target";

export interface ITargetService extends ICRUDService<Target> {}
