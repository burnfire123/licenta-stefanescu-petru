import { ObjectId } from "mongodb";
import { Article } from "./Article";
import { BasicEntity } from "./BasicEntity";
import { Crawler } from "./Crawler";

export interface Publication extends BasicEntity {
    name: string
    description?: string
    url: string
    articles?: Article[];
    crawler?: Crawler;
    crawlerId?: ObjectId;
}