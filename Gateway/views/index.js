"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Party_1 = __importDefault(require("./Party"));
const Politician_1 = __importDefault(require("./Politician"));
function defaultRoute(app) {
    app.get('/', (_req, res) => {
        res.status(200).send('It works!');
    });
}
function assignRoutes(app, objects) {
    defaultRoute(app);
    (0, Politician_1.default)(app, objects);
    (0, Party_1.default)(app, objects);
}
exports.default = assignRoutes;
