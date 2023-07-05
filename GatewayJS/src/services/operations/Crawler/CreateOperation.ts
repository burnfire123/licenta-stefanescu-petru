import { Crawler, PrismaClient, UserStatus } from "@prisma/client";
import ConflictError from "../../../models/errors/ConflictError";
import CreateOperation from "../CreateOperation";

type IInput = Crawler & { currentUser?: any };
type IOutput = Crawler & { token: string };

export default class CreateCrawlerOperation
  extends CreateOperation<IInput, IOutput> {
  constructor(dbConnection: PrismaClient) {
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
    const { token, user } = await this.dbConnection.userPassword.findFirst({
      where: {
        AND: [
          {
            active: true,
          },
          {
            userId: data.currentUser.id,
          },
        ],
      },
      select: {
        token: true,
        user: true,
      },
    });
    if (user?.status !== UserStatus.active) {
      throw new ConflictError("User is disabled.", {
        userId: data.currentUser.id,
      });
    }
    const results = await super.execute({
      ...data,
      userId: data.currentUser.id,
      currentUser: undefined,
    });
    return {
      ...results,
      token,
    };
  }
}
