import Article from "../../models/Article/Article.ts";
import { Publication } from "../../models/index.ts";
import DenoDBRepo from "../DenoDBRepo.ts";
import { Repo } from "../index.ts";

export default class ArticleDenoDBRepo extends DenoDBRepo<Article> implements Repo<Article> {
    _findStatement(): typeof Article {
        return Article
            .join(Publication, Publication.field('publication_id'), Article.field('article_id'))
            .select(
                "publications.publication_id", 
                "publications.name", 
                "publications.url as publicationUrl",
                "publications.data_source", 
                "articles.article_id", 
                "articles.title",
                "articles.url as articleUrl",
                "articles.content");
    }
    find(id: number): Promise<Article | undefined> {
        return this._findStatement().find(id);
    }

    findAll(): Promise<Article[]> {
        return this._findStatement().all();
    }
}