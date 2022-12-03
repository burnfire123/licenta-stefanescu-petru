import express from "npm:express";
import PoliticianService from "../services/PoliticianService/PoliticianService.ts";
import { assignRoutesFromList } from "./helpers.ts";

export default function assignPoliticianRoutes(app: express.Application, objects: {politicianService: PoliticianService}) {
    const endpoints = [
        {
            method: "get",
            path: "/politicians",
            function: async () => {
                return objects.politicianService.getPoliticians();
            }
        },
        {
            method: "post",
            path: "/politicians",
            function: async (req: any) => {
                const {name, partyId} = req.body;
                return objects.politicianService.createPolitician(name, partyId);
            }
        },
        {
            method: "put",
            path: "/politicians/:id",
            function: async (req: any) => {
                const {name, partyId} = req.body;
                return objects.politicianService.updatePolitician(parseInt(req.params.id), name, partyId);
            }
        }
    ];

    assignRoutesFromList(app, endpoints);
}