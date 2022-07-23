import express from "express";
import PoliticianService from "../services/PoliticianService/PoliticianService";

export default function assignPoliticianRoutes(app: express.Application, objects: {politicianService: PoliticianService}) {
    app.get('/politician', async (req, res) => {
        await objects.politicianService.findAll()
            .then((politicians) => {
                res.send(politicians);
            })
            .catch((err) => {
                const status = err.statusCode || 500;
                res.status(status).send(err);
            });
    });
    app.get('/politician/:id', async (req, res) => {
        await objects.politicianService.findById(parseInt(req.params.id))
            .then((politician) => {
                res.send(politician);
            })
            .catch((err) => {
                const status = err.statusCode || 500;
                res.status(status).send(err);
            });
    });
    app.post('/politician', async (req, res) => {
        const {name, image} = req.body;
        await objects.politicianService.create(name, image)
            .then((politician) => {
                res.send(politician);
            })
            .catch((err) => {
                const status = err.statusCode || 500;
                res.status(status).send(err);
            });
    });
    app.put('/politician/:id', async(req, res) => {
        const {name, image} = req.body;
        await objects.politicianService.update(parseInt(req.params.id), name, image)
            .then((politician) => {
                res.send(politician);
            })
            .catch((err) => {
                const status = err.statusCode || 500;
                res.status(status).send(err);
            });
    });
}