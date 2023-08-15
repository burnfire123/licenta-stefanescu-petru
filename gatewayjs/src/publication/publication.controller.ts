import { Controller, Inject } from "@nestjs/common";
import { Publication } from "src/models/Publication";
import { BaseController } from "src/presentation/base/base.controller";
import { IPublicationService } from "./publication.interface";
import { PublicationService } from "./publication.service";

@Controller("publication")
export class PublicationController
  extends BaseController<Publication>
  implements IPublicationService
{
  constructor(@Inject(PublicationService) service: IPublicationService) {
    super(service);
  }
}
