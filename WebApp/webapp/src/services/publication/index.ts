import { Publication, PublicationDTO } from "../../models/Publication";
import { ICRUDService } from "../CRUDService/ICRUDService";
import { CRUDService } from "../CRUDService";

export interface IPublicationService extends ICRUDService<Publication, PublicationDTO> {
	
}

export class PublicationService extends CRUDService<Publication, PublicationDTO> implements IPublicationService {
	constructor() {
		super("publication");
	}
}
export default new PublicationService();