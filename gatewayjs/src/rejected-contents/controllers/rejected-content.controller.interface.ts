import { RejectedContent } from "../entities/rejected-content.entity";

export interface IRejectedContentController {
	getAll(): Promise<RejectedContent[]>;
	findById(id: string): Promise<RejectedContent>;
	delete(id: string): Promise<RejectedContent>;
	revertRejectedContent(id: string): Promise<RejectedContent>;
}