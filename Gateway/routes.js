"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function defaultRoute(app) {
    app.get('/', (_req, res) => {
        res.send('It works!');
    });
}
function assignRoutes(app, objects) {
    defaultRoute(app);
}
exports.default = assignRoutes;
