import { BasicEntity } from "./BasicEntity";
import { Publication } from "./Publication";
import { TargetOccurrence } from "./Target";
import { RejectedContent } from "./ContentFilter";
import { TrainData } from "./TrainData";

export interface Article extends BasicEntity {
  name: string;
  description?: string;
  content: string[];
  url: string;
  publication?: Publication;
  publicationId?: string;
  occurrences?: TargetOccurrence[];
  rejectedContent?: RejectedContent[];
  trainingData?: TrainData[];
}
