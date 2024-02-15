import { Controller, Inject } from "@nestjs/common";
import { Publication, PublicationDocument } from "../models/publication";
import { PublicationDTO } from "../models/publication/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { IPublicationService } from "./publication.interface";
import { PublicationService } from "./publication.service";

export interface IPublicationController extends IBaseController<Publication, PublicationDocument, PublicationDTO> {

}

@Controller("publication")
export class PublicationController
  extends BaseController<Publication, PublicationDocument, PublicationDTO>
  implements IPublicationController
{
  constructor(@Inject(PublicationService) service: IPublicationService) {
    super(service);
  }
}
