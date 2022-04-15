import {Connection, createConnection} from "typeorm";
import "reflect-metadata";
import Politician from "./models/Politician/Politician";
import Party from "./models/Party/Party";

export default async function initConstants() {
   await createConnection({
        type: "sqlite",
        database: ":memory:",
        entities: [Party, Politician],
        synchronize: true,
        logging: false,
        dropSchema: true,
        name: "test"
    });
    await createConnection({
        type: "sqlite",
        database: ":memory:",
        entities: [Party, Politician],
        synchronize: true,
        logging: false,
        dropSchema: true,
        name: "default"
    });
}