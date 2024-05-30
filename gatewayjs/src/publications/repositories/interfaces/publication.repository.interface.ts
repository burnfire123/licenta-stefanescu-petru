import { ICountAllRepository } from "../../../generics/repositories/interfaces/countallrepository.interface";
import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { CreatePublicationDto } from "../../dto/create-publication.dto";
import { UpdatePublicationDto } from "../../dto/update-publication.dto";
import { Publication } from "../../entities/publication.entity";

export interface IPublicationRepository
	extends ICRUDRepository<
		Publication,
		CreatePublicationDto,
		UpdatePublicationDto
	>, ICountAllRepository { }
