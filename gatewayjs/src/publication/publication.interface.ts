import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Publication, PublicationDocument } from "../models/publication";
import { PublicationDTO } from "../models/publication/dto";

export interface IPublicationService extends ICRUDService<Publication, PublicationDocument, PublicationDTO> {}
