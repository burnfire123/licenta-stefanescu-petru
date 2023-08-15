import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { Target } from "src/models/Target";

export interface ITargetService extends ICRUDService<Target> {}
