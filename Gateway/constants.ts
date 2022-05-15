import {createConnection} from "typeorm";
import "reflect-metadata";
import Politician from "./models/Politician/Politician";
import Party from "./models/Party/Party";


export default async function initConstants() {
   await createConnection({
        type: "better-sqlite3",
        database: "./test.sqlite",
        entities: [Party, Politician],
        synchronize: true,
        logging: false,
        dropSchema: true,
        name: "test",
    });
    await createConnection({
        type: "better-sqlite3",
        database: "./main.sqlite",
        entities: [Party, Politician],
        synchronize: true,
        logging: false,
        dropSchema: false,
        name: "default"
    });
}