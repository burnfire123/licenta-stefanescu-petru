import { IMongoRepository } from "src/src/generics/repositories/interfaces/mongorepository.interface";
import { CreateRejectedContentDto } from "../../dto/create-rejected-content.dto";
import { UpdateRejectedContentDto } from "../../dto/update-rejected-content.dto";
import { RejectedContent, RejectedContentDocument } from "../../entities/rejected-content.entity";

export interface IRejectedContentRepository extends IMongoRepository<RejectedContent, RejectedContentDocument, CreateRejectedContentDto, UpdateRejectedContentDto> {

}