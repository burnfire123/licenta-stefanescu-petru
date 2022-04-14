"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
require("reflect-metadata");
const connection = typeorm_1.createConnection({
    type: "sqlite",
    database: ":memory:",
    entities: ["src/entity/**/*.ts"],
    synchronize: true,
    logging: false,
});
