"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function assignPartyRoutes(app, objects) {
    app.get("/party", (_req, res) => {
        objects.partyService.findAll().then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.get("/party/:id", (req, res) => {
        objects.partyService.findById(parseInt(req.params.id)).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.post("/party", (req, res) => {
        const { name, image } = req.body;
        objects.partyService.create(name, image).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.put("/party/:id", (req, res) => {
        const { name, image } = req.body;
        objects.partyService.update(parseInt(req.params.id), name, image).then((data) => {
            res.status(200).send(data);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
}
exports.default = assignPartyRoutes;
