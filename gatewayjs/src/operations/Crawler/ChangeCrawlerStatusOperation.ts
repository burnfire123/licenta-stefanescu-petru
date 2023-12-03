import { ObjectId } from "mongodb";
import { Model } from "mongoose";
import { Crawler } from "../../models/Crawler";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

interface IInput {
  id: string;
  status: boolean;
}

type IOutput = Crawler;

export default class ChangeCrawlerStatusOperation extends Operation<
  IInput,
  IOutput
> {
  private findByIdOperation: FindByIdOperation<Crawler> = new FindByIdOperation(
    this.crawlerModel,
  );
  constructor(private crawlerModel: Model<Crawler>) {
    super();
  }
  async execute(data: IInput): Promise<Crawler> {
    const { id, status } = data;
    const foundCrawler = await this.findByIdOperation.execute(id);
    foundCrawler.active = status;
    await this.crawlerModel.updateOne(
      {
        _id: new ObjectId(id),
      },
      {
        $set: foundCrawler,
      },
    );
    return this.findByIdOperation.execute(id);
  }
}
