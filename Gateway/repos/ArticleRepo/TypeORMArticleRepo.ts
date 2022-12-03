import { typeorm } from "../../utils/packageHelper.ts";
import Article from "../../models/Article/Article.ts";
import Validator from "../../models/Validator/Validator.ts";
import Repo from "../AbstractRepo.ts";
import TypeORMRepo from "../TypeORMRepo.ts";
import ArticleRepo from "./ArticleRepo.ts";
const { EntityManager } = typeorm;

export default class TypeORMArticleRepo extends TypeORMRepo<Article> implements ArticleRepo {
    constructor(entityManager: EntityManager, validator: Validator<Article>) {
        super(entityManager, Article, validator);
    }
}