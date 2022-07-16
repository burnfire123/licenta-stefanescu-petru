import express from "express";
import PoliticianService from "../services/PoliticianService/PoliticianService";

export default function assignPoliticianRoutes(app: express.Application, objects: {politicianService: PoliticianService}) {
    app.get('/politician', (req, res) => {
        objects.politicianService.findAll()
            .then((politicians) => {
                res.send(politicians);
            })
            .catch((err) => {
                const status = err.statusCode || 500;
                res.status(status).send(err);
            });
    });
    app.get('/politician/:id', (req, res) => {
        objects.politicianService.findById(parseInt(req.params.id))
            .then((politician) => {
                res.send(politician);
            })
            .catch((err) => {
                const status = err.statusCode || 500;
                res.status(status).send(err);
            });
    });
    app.post('/politician', (req, res) => {
        const {name, image} = req.body;
        objects.politicianService.create(name, image)
            .then((politician) => {
                res.send(politician);
            })
            .catch((err) => {
                const status = err.statusCode || 500;
                res.status(status).send(err);
            });
    });
    app.put('/politician/:id', (req, res) => {
        const {name, image} = req.body;
        objects.politicianService.update(parseInt(req.params.id), name, image)
            .then((politician) => {
                res.send(politician);
            })
            .catch((err) => {
                const status = err.statusCode || 500;
                res.status(status).send(err);
            });
    });
}