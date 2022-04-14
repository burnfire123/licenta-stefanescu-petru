import * as express from "express";

function defaultRoute(app: express.Application) {
    app.get('/', (_req, res) => {
        res.send('It works!');
    });
}

export default function createRoutes(app: express.Application) {
    defaultRoute(app);
}