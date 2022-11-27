import {createConnection} from "typeorm";
import "reflect-metadata";
import Politician from "./models/Politician/Politician";
import Party from "./models/Party/Party";
import Article from "./models/Article/Article";
import dotenv from 'dotenv';
import Membership from "./models/Membership/Membership";
import Publication from "./models/Publication/Publication";
import dotenvExpand from 'dotenv-expand';

const env = dotenv.config();
dotenvExpand.expand(env);
const { DB_USER, DB_PASS, DB_HOST, DB_PORT} = process.env;
const DB_TYPE = "postgres";
const entities = [
    Politician,
    Party,
    Article,
    Publication,
    Membership
];

export async function initTestDBConnection() {
    try{
        await createConnection({
            type: DB_TYPE,
            database: "test_thesis",
            host: DB_HOST,
            port: parseInt(DB_PORT!),
            username: DB_USER,
            password: DB_PASS,
            entities: entities,
            synchronize: true,
            logging: false,
            dropSchema: true,
            name: "test",
        });
    }
    catch(e:any){
        if(e.code === "ECONNREFUSED"){
            console.error("Error while connecting to database");
        }
        throw e;
    }
}

export async function initMainDBConnection() {
    try{
        await createConnection({
            type: DB_TYPE,
            database: "main_thesis",
            host: DB_HOST,
            port: parseInt(DB_PORT!),
            username: DB_USER,
            password: DB_PASS,
            entities: entities,
            synchronize: true,
            logging: false,
            dropSchema: true,
            name: "default",
        });
    }
    catch(e:any){
        if(e.code === "ECONNREFUSED"){
            console.error("Error while connecting to database");
        }
        throw e;
    }
}