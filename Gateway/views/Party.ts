import PartyService from "../services/PartyService/PartyService";
import PoliticianService from "../services/PoliticianService/PoliticianService";

export default function assignPartyRoutes(app: any, objects: {
    partyService: PartyService;
    politicianService: PoliticianService;
}) {
    app.get("/party", async (_req:any, res:any) => {
        await objects.partyService.findAll().then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.get("/party/:id", async (req:any, res:any) => {
        await objects.partyService.findById(parseInt(req.params.id)).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.post("/party", async (req:any, res:any) => {
        const {name, image} = req.body;
        await objects.partyService.create(name, image).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.put("/party/:id", async (req:any, res:any) => {
        const {name, image} = req.body;
        await objects.partyService.update(parseInt(req.params.id), name, image).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
}