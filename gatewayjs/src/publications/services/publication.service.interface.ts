import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";

export interface IPublicationService
	extends ICRUDService<Publication, CreatePublicationDto, UpdatePublicationDto> { }