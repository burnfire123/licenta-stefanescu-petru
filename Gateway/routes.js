"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function defaultRoute(app) {
    app.get('/', function (_req, res) {
        res.send('It works!');
    });
}
function createRoutes(app) {
    defaultRoute(app);
}
exports.default = createRoutes;
