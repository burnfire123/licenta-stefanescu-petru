import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Publication } from "../models/Publication";

export interface IPublicationService extends ICRUDService<Publication> {}
