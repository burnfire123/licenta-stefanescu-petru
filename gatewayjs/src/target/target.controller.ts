import { Controller, Inject } from "@nestjs/common";
import { Target, TargetDocument } from "../models/target";
import { TargetDTO } from "../models/target/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { ITargetService } from "./target.interface";
import { EventEmittingTargetService } from "./target.service";

export interface ITargetController extends IBaseController<Target, TargetDocument, TargetDTO> {

}

@Controller("target")
export class TargetController
  extends BaseController<Target, TargetDocument, TargetDTO>
  implements ITargetController
{
  constructor(@Inject(EventEmittingTargetService) service: ITargetService) {
    super(service);
  }
}
