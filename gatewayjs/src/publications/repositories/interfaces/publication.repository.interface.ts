import { IMongoRepository } from "../../../generics/repositories/interfaces/mongorepository.interface";
import { CreatePublicationDto } from "../../dto/create-publication.dto";
import { UpdatePublicationDto } from "../../dto/update-publication.dto";
import { Publication, PublicationDocument } from "../../entities/publication.entity";

export interface IPublicationRepository extends IMongoRepository<Publication, PublicationDocument, CreatePublicationDto, UpdatePublicationDto> {

}