import { EntityManager } from "typeorm";
import Article from "../../models/Article/Article";
import Validator from "../../models/Validator/Validator";
import Repo from "../AbstractRepo";
import TypeORMRepo from "../TypeORMRepo";
import ArticleRepo from "./ArticleRepo";

export default class TypeORMArticleRepo extends TypeORMRepo<Article> implements ArticleRepo {
    constructor(entityManager: EntityManager, validator: Validator<Article>) {
        super(entityManager, Article, validator);
    }
}