import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { CreateRejectedContentDto } from "../../dto/create-rejected-content.dto";
import { UpdateRejectedContentDto } from "../../dto/update-rejected-content.dto";
import { RejectedContent } from "../../entities/rejected-content.entity";

export interface IRejectedContentRepository
	extends ICRUDRepository<
		RejectedContent,
		CreateRejectedContentDto,
		UpdateRejectedContentDto
	> { }
