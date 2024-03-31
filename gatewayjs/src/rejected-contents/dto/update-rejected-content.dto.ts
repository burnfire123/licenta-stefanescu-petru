import { PartialType } from "@nestjs/mapped-types";
import { CreateRejectedContentDto } from "./create-rejected-content.dto";

export class UpdateRejectedContentDto extends PartialType(
  CreateRejectedContentDto,
) {}
