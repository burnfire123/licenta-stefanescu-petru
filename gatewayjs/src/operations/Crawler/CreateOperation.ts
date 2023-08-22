import { ConflictException } from "@nestjs/common";
import { Db, ObjectId } from "mongodb";
import { WithId } from "src/src/models/WithId";
import { Crawler } from "../../models/Crawler";
import { User, UserPassword, UserStatus } from "../../models/User";
import CreateOperation from "../CreateOperation";

type IInput = Crawler & { currentUser?: WithId<User> };
type IOutput = WithId<Crawler & { token: string }>;

export default class CreateCrawlerOperation extends CreateOperation<
  IInput,
  IOutput
> {
  constructor(dbConnection: Db) {
    super(dbConnection, "crawler", {
      type: {
        type: "string",
        inclusion: ["programatic", "robots_file", "visual", "manual"],
      },
      userId: {
        presence: true,
      },
    });
  }
  async execute(data: IInput): Promise<IOutput> {
    const authorizationResults: { token: string; user: User }[] =
      await this.dbConnection
        .collection<UserPassword>("userPassword")
        .aggregate<{ token: string; user: User }>([
          {
            $lookup: {
              from: "user",
              localField: "userId",
              foreignField: "_id",
              as: "user",
            },
          },
          {
            $unwind: {
              path: "$user",
            },
          },
          {
            $project: {
              token: true,
              user: true,
              _id: false,
            },
          },
          {
            $match: {
              "user._id": new ObjectId(data.currentUser._id),
              "user.status": "active",
            },
          },
        ])
        .toArray();
    const { token, user } = authorizationResults[0];
    if (user?.status !== UserStatus.active) {
      throw new ConflictException({
        error: "User is disabled.",
        userId: data.currentUser._id,
      });
    }
    const results = await super.execute({
      active: true,
      configs: [],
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
