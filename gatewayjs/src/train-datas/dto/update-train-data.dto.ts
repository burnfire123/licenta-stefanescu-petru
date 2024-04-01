import { PartialType } from "@nestjs/mapped-types";
import { CreateTrainDataDto } from "./create-train-data.dto";

export class UpdateTrainDataDto extends PartialType(CreateTrainDataDto) {}
