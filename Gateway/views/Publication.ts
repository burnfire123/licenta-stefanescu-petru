import express from "express";
import PublicationService from "../services/PublicationService/PublicationService";

export default function assignPublicationRoutes(app: express.Application, objects: {publicationService: PublicationService}) {
    app.get('/publication', async (req, res) => {
        await objects.publicationService.getPublications().then((publications) => {
            res.send(publications);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
    app.post('/publication', async (req, res) => {
        const {name, url} = req.body;
        await objects.publicationService.addPublication(name, url).then((publication) => {
            res.send(publication);
        }).catch((err) => {
            const status = err.statusCode || 500;
            res.status(status).send(err);
        });
    });
}