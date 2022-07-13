import { EntityManager } from "typeorm";
import Article from "../models/Article/Article";
import Validator from "../models/Validator";
import Repo from "./AbstractRepo";
import TypeORMRepo from "./TypeORMRepo";

export default class ArticleRepo extends TypeORMRepo<Article> implements Repo<Article> {
    constructor(entityManager: EntityManager, validator: Validator<Article>) {
        super(entityManager, Article, validator);
    }
}