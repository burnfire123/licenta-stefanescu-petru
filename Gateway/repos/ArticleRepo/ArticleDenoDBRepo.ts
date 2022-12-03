import Article from "../../models/Article/Article.ts";
import DenoDBRepo from "../DenoDBRepo.ts";
import { Repo } from "../index.ts";

export default class ArticleDenoDBRepo extends DenoDBRepo<Article> implements Repo<Article> {
    find(id: number): Promise<Article | undefined> {
        return Article.find(id);
    }

    findAll(): Promise<Article[]> {
        return Article.all();
    }
}