import { IMongoRepository } from "../../../generics/repositories/interfaces/mongorepository.interface";
import { CreateContentFilterDto } from "../../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../../dto/update-content-filter.dto";
import { ContentFilter, ContentFilterDocument } from "../../entities/content-filter.entity";

export interface IContentFilterRepository extends IMongoRepository<ContentFilter, ContentFilterDocument, CreateContentFilterDto, UpdateContentFilterDto> {

}