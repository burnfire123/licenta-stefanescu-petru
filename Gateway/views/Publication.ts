import express from "npm:express";
import PublicationService from "../services/PublicationService/PublicationService.ts";
import { assignRoutesFromList } from "./helpers.ts";

export default function assignPublicationRoutes(app: express.Application, objects: {publicationService: PublicationService}) {
    const endpoints = [
        {
            method: "get",
            path: "/publication",
            function: async () => {
                return objects.publicationService.getPublications();
            }
        },
        {
            method: "post",
            path: "/publication",
            function: async (req: any) => {
                const {name, url, dataSource='manual'} = req.body;
                return objects.publicationService.addPublication(name, url, dataSource);
            }
        }
    ];

    assignRoutesFromList(app, endpoints);
}