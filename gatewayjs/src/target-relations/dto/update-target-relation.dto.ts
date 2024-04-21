import { PartialType } from "@nestjs/mapped-types";
import { CreateTargetRelationDto } from "./create-target-relation.dto";

export class UpdateTargetRelationDto extends PartialType(CreateTargetRelationDto) { }
