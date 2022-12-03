import Article from "../../models/Article/Article.ts";
import Repo from "../AbstractRepo.ts";

export default interface ArticleRepo extends Repo<Article> {
}