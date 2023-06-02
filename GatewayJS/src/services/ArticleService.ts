import { PrismaClient, Prisma } from "@prisma/client";
import IValidatorConstraints from "./IValidatorConstraints";
import { EntityName, IService, Service } from "./Service";

export interface IArticleService extends IService {

}

export class ArticleService extends Service implements IArticleService {
    entityName: EntityName = "article";
    constraints: IValidatorConstraints = {
        name: {
            presence: true,
            length: {
                minimum: 6
            },
            type: "string"
        },
        url: {
            presence: true,
            length: {
                minimum: 6
            },
            type: "string",
            url: true
        },
        content: {
            presence: true,
            type: "array"
        }
    };
    dbConnection: PrismaClient<Prisma.PrismaClientOptions, never, Prisma.RejectOnNotFound | Prisma.RejectPerOperation>;
}