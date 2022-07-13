import Article from "../../models/Article/Article";
import Repo from "../AbstractRepo";

export default interface ArticleRepo extends Repo<Article> {
}