import { IsBoolean, IsMongoId, IsString } from "class-validator";
import { ObjectId } from "mongodb";
import { Model } from "mongoose";
import { Crawler, CrawlerDocument } from "src/src/models/crawler";
import FindByIdOperation from "../FindByIdOperation";
import { Operation } from "../Operation";

class IInput {
  @IsString()
  @IsMongoId()
  id: string;
  @IsBoolean()
  status: boolean;
}

type IOutput = CrawlerDocument;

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
  async execute(data: IInput): Promise<IOutput> {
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
