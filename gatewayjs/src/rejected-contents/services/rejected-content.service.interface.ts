import { IDeleteService } from "../../generics/services/interfaces/deleteservice.interface";
import { IFindByIdService } from "../../generics/services/interfaces/findbyidservice.interface";
import { IGetAllService } from "../../generics/services/interfaces/getallservice.interface";
import { RejectedContent } from "../entities/rejected-content.entity";

export interface IRejectedContentService
	extends IFindByIdService<RejectedContent>,
	IGetAllService<RejectedContent>,
	IDeleteService<RejectedContent> {
	revertRejectedContent(id: string): Promise<RejectedContent>;
}
