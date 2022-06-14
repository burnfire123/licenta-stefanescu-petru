import {createConnection} from "typeorm";
import "reflect-metadata";
import Politician from "./models/Politician/Politician";
import Party from "./models/Party/Party";
import Article from "./models/Article/Article";
import dotenv from 'dotenv';


dotenv.config();
const { DB_USER, DB_PASS, DB_HOST, DB_PORT} = process.env;
const DB_TYPE = "postgres";

export default async function initConstants() {
   await createConnection({
        type: DB_TYPE,
        database: "test_thesis",
        host: DB_HOST,
        port: parseInt(DB_PORT!),
        username: DB_USER,
        password: DB_PASS,
        entities: [Party, Politician, Article],
        synchronize: true,
        logging: false,
        dropSchema: true,
        name: "test",
    });
    await createConnection({
        type: DB_TYPE,
        database: "main_thesis",
        host: DB_HOST,
        port: parseInt(DB_PORT!),
        username: DB_USER,
        password: DB_PASS,
        entities: [Party, Politician, Article],
        synchronize: true,
        logging: false,
        dropSchema: false,
        name: "default",
    });
}