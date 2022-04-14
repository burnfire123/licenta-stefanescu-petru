"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const routes_1 = __importDefault(require("./routes"));
dotenv_1.default.config();
async function main() {
    const app = express_1.default();
    const port = process.env.PORT || 3000;
    routes_1.default(app);
    app.listen(port, () => {
        console.log(`Server listening on port ${port}`);
    });
}
main();
