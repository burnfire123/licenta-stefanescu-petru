import { ICRUDRepository } from "src/src/generics/repositories/interfaces/crudrepository.interface";
import { CreateLearnerDto } from "../../dto/create-learner.dto";
import { UpdateLearnerDto } from "../../dto/update-learner.dto";
import { Learner } from "../../entities/learner.entity";

export interface ILearnerRepository extends ICRUDRepository<Learner, CreateLearnerDto, UpdateLearnerDto> {

}