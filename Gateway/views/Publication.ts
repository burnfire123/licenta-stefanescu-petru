import express from "express";
import PublicationService from "../services/PublicationService/PublicationService";

export default function assignPublicationRoutes(app: express.Application, objects: {publicationService: PublicationService}) {
    app.get('/publication', (req, res) => {
        objects.publicationService.getPublications().then((publications) => {
            res.send(publications);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.post('/publication', (req, res) => {
        const {name, url} = req.body;
        objects.publicationService.addPublication(name, url).then((publication) => {
            res.send(publication);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
}