import PartyService from "../services/PartyService/PartyService";
import PoliticianService from "../services/PoliticianService/PoliticianService";
import { assignRoutesFromList } from "./helpers";

export default function assignPartyRoutes(app: any, objects: {
    partyService: PartyService;
    politicianService: PoliticianService;
}) {
    const endpoints = [
        {
            method: "get",
            path: "/party",
            function: async () => {
                return objects.partyService.findAll();
            }
        },
        {
            method: "get",
            path: "/party/:id",
            function: async (req: any) => {
                return objects.partyService.findById(parseInt(req.params.id));
            }
        },
        {
            method: "post",
            path: "/party",
            function: async (req: any) => {
                const { name, image } = req.body;
                return objects.partyService.create(name, image);
            }
        },
        {
            method: "put",
            path: "/party/:id",
            function: async (req: any) => {
                const { name, image } = req.body;
                return objects.partyService.update(parseInt(req.params.id), name, image);
            }
        }
    ];

    assignRoutesFromList(app, endpoints);
}