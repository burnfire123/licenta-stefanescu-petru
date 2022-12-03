import Article from "../../models/Article/Article.ts";

export default interface ArticleService {
    getArticles(): Promise<Article[]>;
    saveArticle({title, url, content, publicationId}: {title: string, url: string, content: string[], publicationId: number}): Promise<Article>;
}