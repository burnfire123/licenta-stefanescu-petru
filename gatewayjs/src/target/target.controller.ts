import { Controller, Inject } from "@nestjs/common";
import { Target } from "src/models/Target";
import { BaseController } from "src/presentation/base/base.controller";
import { ITargetService } from "./target.interface";
import { EventEmittingTargetService } from "./target.service";

@Controller("target")
export class TargetController
  extends BaseController<Target>
  implements ITargetService
{
  constructor(@Inject(EventEmittingTargetService) service: ITargetService) {
    super(service);
  }
}
