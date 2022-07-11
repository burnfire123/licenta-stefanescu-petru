"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Article_1 = __importDefault(require("../models/Article/Article"));
const TypeORMRepo_1 = __importDefault(require("./TypeORMRepo"));
class ArticleRepo extends TypeORMRepo_1.default {
    constructor(entityManager, validator) {
        super(entityManager, Article_1.default, validator);
    }
}
exports.default = ArticleRepo;
