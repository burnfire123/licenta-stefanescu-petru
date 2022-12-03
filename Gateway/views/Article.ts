import express from "npm:express";
import ArticleService from "../services/ArticleService/ArticleService.ts";
import {assignRoutesFromList} from "./helpers.ts";


export default function assignArticleRoutes(app: express.Application, objects: {articleService: ArticleService}) {

    const endpoints = [
        {
            method: "get",
            path: "/article",
            function: async () => {
                return objects.articleService.getArticles();
            }
        },
        {
            method: "post",
            path: "/article",
            function: async (req: any) => {
                const {publicationId, title, url, content} = req.body;
                return objects.articleService.saveArticle({publicationId, title, url, content});
            }
        }
    ];

    assignRoutesFromList(app, endpoints);
}