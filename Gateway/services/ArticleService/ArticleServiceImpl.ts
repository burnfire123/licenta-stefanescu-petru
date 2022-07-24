import Article from "../../models/Article/Article";
import ArticleService from "./ArticleService";
import ArticleRepo from "../../repos/ArticleRepo/ArticleRepo";
import PublicationRepo from "../../repos/PublicationRepo/PublicationRepo";
import ValidationError from "../../models/Error/ValidationError";

export default class ArticleServiceImpl implements ArticleService {
    private articleRepo: ArticleRepo;
    private publicationRepo: PublicationRepo;
    constructor(articleRepository: ArticleRepo, publicationRepository: PublicationRepo) {
        this.articleRepo = articleRepository;
        this.publicationRepo = publicationRepository;
    }
    async getArticles(): Promise<Article[]> {
        return this.articleRepo.findAll();
    }
    async saveArticle({ title, url, content, publicationId }: { title: string, url: string, content: string[], publicationId: number }): Promise<Article> {
        const publication = await this.publicationRepo.find(publicationId);
        if (!publication) {
            throw new ValidationError('Publication', 'Publication not found');
        }
        const article = new Article(undefined, publication, url, title, content);
        return this.articleRepo.create(article);
    }
}