import { IMongoRepository } from "src/src/generics/repositories/interfaces/mongorepository.interface";
import { CreateTargetDto } from "../../dto/create-target.dto";
import { UpdateTargetDto } from "../../dto/update-target.dto";
import { Target, TargetDocument } from "../../entities/target.entity";

export interface ITargetRepository extends IMongoRepository<Target, TargetDocument, CreateTargetDto, UpdateTargetDto> {

}