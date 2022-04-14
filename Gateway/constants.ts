import {createConnection} from "typeorm";
import "reflect-metadata";

const connection = createConnection({
    type: "sqlite",
    database: ":memory:",
    entities: ["src/entity/**/*.ts"],
    synchronize: true,
    logging: false,
    dropSchema: true,
});