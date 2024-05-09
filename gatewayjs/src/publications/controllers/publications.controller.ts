import { Controller, Inject } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";
import { IPublicationService } from "../services/publication.service.interface";
import { PublicationService } from "../services/publications.service";

@Controller("publication")
export class PublicationsController extends CRUDController<Publication, CreatePublicationDto, UpdatePublicationDto> {
	constructor(@Inject(PublicationService) publicationsService: IPublicationService) {
		super(publicationsService);
	}
}
