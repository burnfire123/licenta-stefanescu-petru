import { ConflictException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Crawler, CrawlerDocument } from "../models/crawler";
import { CrawlerDTO, crawlerJoiSchema } from "../models/crawler/dto";
import { User } from "../models/user";
import { UserStatus } from "../models/user/UserStatus";
import { WithCurrentUser } from "../models/user/WithCurrentUser";
import ChangeCrawlerStatusOperation from "../operations/Crawler/ChangeCrawlerStatusOperation";
import FindByIdOperation from "../operations/FindByIdOperation";
import { ICrawlerService } from "./crawler.interface";

@Injectable()
export class CrawlerService
  extends CRUDService<Crawler, CrawlerDocument, WithCurrentUser<CrawlerDTO>>
  implements ICrawlerService
{
  private async changeCrawlerStatus(
    id: string,
    status: boolean,
  ): Promise<CrawlerDocument> {
    return this.changeCrawlerStatusOperation.execute({ id, status });
  }
  async activateCrawler(id: string): Promise<CrawlerDocument> {
    return this.changeCrawlerStatus(id, true);
  }
  deactivateCrawler(id: string): Promise<CrawlerDocument> {
    return this.changeCrawlerStatus(id, false);
  }
  constructor(
    @InjectModel(Crawler.name) model: Model<CrawlerDocument>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {
    super(model, crawlerJoiSchema);
  }
  private changeCrawlerStatusOperation: ChangeCrawlerStatusOperation =
    new ChangeCrawlerStatusOperation(this.model);
  private findUserById: FindByIdOperation<User> = new FindByIdOperation(
    this.userModel,
  );
  async create(data: WithCurrentUser<CrawlerDTO>): Promise<CrawlerDocument> {
    await this.joiSchema.validateAsync(data);
    if (!data?.currentUser) {
      throw new ConflictException({
        error: "No user provided",
      });
    }
    const { id: userId } = data.currentUser;
    const user = await this.findUserById.execute(userId);
    if (user.status !== UserStatus.active) {
      throw new ConflictException({
        error: "User is disabled.",
        userId,
      });
    }
    delete data.currentUser;
    const results = await super.createInternal(
      {
        active: true,
        ...data,
        user,
        publicationCrawlers: [],
        publications: [],
        configs: data.configs ?? [],
      },
    );
    results["token"] = user.passwords.at(-1).token;
    return results;
  }

  async update(id: string, data: WithCurrentUser<CrawlerDTO>): Promise<CrawlerDocument> {
    await this.joiSchema.validateAsync(data);
    await this.joiSchema.validateAsync(data);
    if (!data?.currentUser) {
      throw new ConflictException({
        error: "No user provided",
      });
    }
    const { id: userId } = data.currentUser;
    const user = await this.findUserById.execute(userId);
    if (user.status !== UserStatus.active) {
      throw new ConflictException({
        error: "User is disabled.",
        userId,
      });
    }
    delete data.currentUser;
    const results = await super.updateInternal(
      id,
      {
        active: true,
        ...data,
        user,
        publicationCrawlers: [],
        publications: [],
        configs: data.configs ?? [],
      },
    );
    results["token"] = user.passwords.at(-1).token;
    return results;
  }
}
