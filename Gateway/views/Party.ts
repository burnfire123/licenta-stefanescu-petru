import PartyService from "../services/PartyService/PartyService";
import PoliticianService from "../services/PoliticianService/PoliticianService";

export default function assignPartyRoutes(app: any, objects: {
    partyService: PartyService;
    politicianService: PoliticianService;
}) {
    app.get("/party", (_req:any, res:any) => {
        objects.partyService.findAll().then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.get("/party/:id", (req:any, res:any) => {
        objects.partyService.findById(parseInt(req.params.id)).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.post("/party", (req:any, res:any) => {
        const {name, image} = req.body;
        objects.partyService.create(name, image).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.put("/party/:id", (req:any, res:any) => {
        const {name, image} = req.body;
        objects.partyService.update(parseInt(req.params.id), name, image).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
}