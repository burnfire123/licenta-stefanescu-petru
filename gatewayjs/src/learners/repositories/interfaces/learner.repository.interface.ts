import { ICountAllRepository } from "../../../generics/repositories/interfaces/countallrepository.interface";
import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { WithCurrentUser } from "../../../users/entities/with-current-user.entity";
import { CreateLearnerDto } from "../../dto/create-learner.dto";
import { UpdateLearnerDto } from "../../dto/update-learner.dto";
import { Learner } from "../../entities/learner.entity";

export interface ILearnerRepository
	extends ICRUDRepository<Learner, WithCurrentUser<CreateLearnerDto>, WithCurrentUser<UpdateLearnerDto>>, ICountAllRepository { }
