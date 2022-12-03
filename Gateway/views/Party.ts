import PartyService from "../services/PartyService/PartyService.ts";
import PoliticianService from "../services/PoliticianService/PoliticianService.ts";
import { assignRoutesFromList } from "./helpers.ts";

export default function assignPartyRoutes(app: any, objects: {
    partyService: PartyService;
    politicianService: PoliticianService;
}) {
    const endpoints = [
        {
            method: "get",
            path: "/parties",
            function: async () => {
                return objects.partyService.findAll();
            }
        },
        {
            method: "get",
            path: "/parties/:id",
            function: async (req: any) => {
                return objects.partyService.findById(parseInt(req.params.id));
            }
        },
        {
            method: "post",
            path: "/parties",
            function: async (req: any) => {
                const { name, image } = req.body;
                return objects.partyService.create(name, image);
            }
        },
        {
            method: "put",
            path: "/parties/:id",
            function: async (req: any) => {
                const { name, image } = req.body;
                return objects.partyService.update(parseInt(req.params.id), name, image);
            }
        }
    ];

    assignRoutesFromList(app, endpoints);
}