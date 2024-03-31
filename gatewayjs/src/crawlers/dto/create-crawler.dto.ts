import { User } from "../../models/user";

export class CreateCrawlerDto {
  type: string;
  active?: boolean;
  configs?: object;
  user: User;
}
