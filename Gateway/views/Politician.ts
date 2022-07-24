import express from "express";
import PoliticianService from "../services/PoliticianService/PoliticianService";
import { assignRoutesFromList } from "./helpers";

export default function assignPoliticianRoutes(app: express.Application, objects: {politicianService: PoliticianService}) {
    const endpoints = [
        {
            method: "get",
            path: "/politician",
            function: async () => {
                return objects.politicianService.getPoliticians();
            }
        },
        {
            method: "post",
            path: "/politician",
            function: async (req: any) => {
                const {name, partyId} = req.body;
                return objects.politicianService.createPolitician(name, partyId);
            }
        },
        {
            method: "put",
            path: "/politician/:id",
            function: async (req: any) => {
                const {name, partyId} = req.body;
                return objects.politicianService.updatePolitician(parseInt(req.params.id), name, partyId);
            }
        }
    ];
    app.get('/politician', async (req, res) => {
        await objects.politicianService.getPoliticians()
            .then((politicians) => {
                res.send(politicians);
            });
    });

    assignRoutesFromList(app, endpoints);
}