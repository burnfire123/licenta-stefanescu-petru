import { Db, WithId } from "mongodb";
import { Crawler } from "../../../models/Crawler";
import ConflictError from "../../../models/errors/ConflictError";
import CreateOperation from "../CreateOperation";
import { User, UserPassword, UserStatus } from "../../../models/User";

type IInput = Crawler & { currentUser?: WithId<User> };
type IOutput = Crawler & { token: string };

export default class CreateCrawlerOperation
  extends CreateOperation<IInput, IOutput> {
  constructor(dbConnection: Db) {
    super(dbConnection, "crawler", {
      type: {
        type: "string",
        inclusion: ["programatic", "robots_file", "visual", "manual"],
      },
      userId: {
        presence: true,
        type: "string",
      },
    });
  }
  async execute(data: IInput): Promise<IOutput> {
    const { token, user } = await this.dbConnection.collection<UserPassword>("userPassword").aggregate([
      {
        $match: {
          $and: [
            {
              active: true
            }, {
              userId: data.currentUser._id
            }
          ]
        }
      }
    ]).toArray()[0];
    if (user?.status !== UserStatus.active) {
      throw new ConflictError("User is disabled.", {
        userId: data.currentUser._id,
      });
    }
    const results = await super.execute({
      ...data,
      userId: data.currentUser._id,
      currentUser: undefined,
    });
    return {
      ...results,
      token,
    };
  }
}
