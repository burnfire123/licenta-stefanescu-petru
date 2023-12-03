import { ConflictException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Crawler } from "../models/Crawler";
import { User, UserStatus, WithCurrentUser } from "../models/User";
import ChangeCrawlerStatusOperation from "../operations/Crawler/ChangeCrawlerStatusOperation";
import FindByIdOperation from "../operations/FindByIdOperation";
import { ICrawlerService } from "./crawler.interface";

@Injectable()
export class CrawlerService
  extends CRUDService<Crawler>
  implements ICrawlerService
{
  private async changeCrawlerStatus(
    id: string,
    status: boolean,
  ): Promise<Crawler> {
    return this.changeCrawlerStatusOperation.execute({ id, status });
  }
  async activateCrawler(id: string): Promise<Crawler> {
    return this.changeCrawlerStatus(id, true);
  }
  deactivateCrawler(id: string): Promise<Crawler> {
    return this.changeCrawlerStatus(id, false);
  }
  constructor(
    @InjectModel(Crawler.name) model: Model<Crawler>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {
    super(model);
  }
  private changeCrawlerStatusOperation: ChangeCrawlerStatusOperation =
    new ChangeCrawlerStatusOperation(this.model);
  private findUserById: FindByIdOperation<User> = new FindByIdOperation(
    this.userModel,
  );
  async create(data: WithCurrentUser<Crawler>): Promise<Crawler> {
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
    const results = await super.create(
      Object.assign({
        active: true,
        ...data,
        user,
      }),
    );
    results["token"] = user.passwords.at(-1).token;
    return results;
  }

  async update(id: string, data: WithCurrentUser<Crawler>): Promise<Crawler> {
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
    const results = await super.update(
      id,
      Object.assign({
        active: true,
        ...data,
        user,
      }),
    );
    results["token"] = user.passwords.at(-1).token;
    return results;
  }
}
