import { ObjectId } from "mongodb";
import { BasicEntity } from "./BasicEntity";
import { Publication } from "./Publication";
import { User } from "./User";

export interface CrawlerConfig extends BasicEntity {
    name: string
    value: string
    crawler: Crawler
    crawlerId?: ObjectId
}

export interface Crawler extends BasicEntity {
    type: string
    active: boolean
    publications: Publication[]
    configs: CrawlerConfig[]
    user?: User
    userId?: ObjectId
}