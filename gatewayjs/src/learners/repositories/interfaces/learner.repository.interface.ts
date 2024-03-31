import { IMongoRepository } from "src/src/generics/repositories/interfaces/mongorepository.interface";
import { CreateLearnerDto } from "../../dto/create-learner.dto";
import { UpdateLearnerDto } from "../../dto/update-learner.dto";
import { Learner, LearnerDocument } from "../../entities/learner.entity";

export interface ILearnerRepository extends IMongoRepository<Learner, LearnerDocument, CreateLearnerDto, UpdateLearnerDto> {

}