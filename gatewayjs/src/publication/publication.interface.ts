import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { Publication } from "src/models/Publication";

export interface IPublicationService extends ICRUDService<Publication> {}
