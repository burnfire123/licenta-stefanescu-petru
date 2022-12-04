import Article from "../../models/Article/Article.ts";
import ArticleService from "./ArticleService.ts";
import ArticleRepo from "../../repos/ArticleRepo/ArticleRepo.ts";
import PublicationRepo from "../../repos/PublicationRepo/PublicationRepo.ts";
import ValidationError from "../../models/Error/ValidationError.ts";

export default class ArticleServiceImpl implements ArticleService {
    private articleRepo: ArticleRepo;
    private publicationRepo: PublicationRepo;
    constructor(articleRepository: ArticleRepo, publicationRepository: PublicationRepo) {
        this.articleRepo = articleRepository;
        this.publicationRepo = publicationRepository;
    }
    getArticles(): Promise<Article[]> {
        return this.articleRepo.findAll();
    }
    async saveArticle({ title, url, content, publicationId }: { title: string, url: string, content: string[], publicationId: number }): Promise<Article> {
        const publication = await this.publicationRepo.find(publicationId);
        if (!publication) {
            throw new ValidationError('Publication', 'Publication not found');
        }
        const article = new Article();
        article.publicationId = publicationId;
        article.content = content[0]; //TODO: Vezi cum poti face ca DenoDB sa accepte array aici 
        article.url = url;
        article.title = title;
        return this.articleRepo.create(article);
    }
}