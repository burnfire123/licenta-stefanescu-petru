import { ObjectId } from "mongodb";
import { BasicEntity } from "./BasicEntity";
import { Publication } from "./Publication";
import { User } from "./User";

export enum CrawlerType {
    robots_file,
    visual,
    manual
}

export interface CrawlerConfig extends BasicEntity {
    name: string
    value: string
    crawler: Crawler
    crawlerId?: ObjectId
}

export interface Crawler extends BasicEntity {
    type: CrawlerType
    active: boolean
    publications: Publication[]
    configs: CrawlerConfig[]
    user?: User
    userId?: ObjectId
}