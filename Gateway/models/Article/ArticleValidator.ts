import NetworkValidator from "../Validator/NetworkValidator.ts";
import Article from "./Article.ts";

export default class ArticleValidator extends NetworkValidator<Article> {
    protected performChecks(entity: Article): string[] {
        const errors: string[] = [];
        if (!entity.title) {
            errors.push("Article title is required");
        }
        if (!entity.content) {
            errors.push("Article content is required");
        }
        if (!entity.foundDate) {
            errors.push("Article found date is required");
        }
        if (!entity.publication) {
            errors.push("Article publication is required");
        }
        if(!entity.url) {
            errors.push("Article url is required");
        }
        return errors;
    }
}