import Validator from "../Validator";
import Article from "./Article";

export default class ArticleValidator implements Validator<Article> {
    validate(article: Article): void {
        console.log(article);
        if (!article.title) {
            throw new Error("Article title is required");
        }
        if (!article.content) {
            throw new Error("Article content is required");
        }
        if (!article.foundDate) {
            throw new Error("Article found date is required");
        }
        if (!article.publication) {
            throw new Error("Article publication is required");
        }
    }
}