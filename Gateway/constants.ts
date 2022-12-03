import {DataSource, DataSourceOptions} from "npm:typeorm";
import Politician from "./models/Politician/Politician.ts";
import Party from "./models/Party/Party.ts";
import Article from "./models/Article/Article.ts";
import Membership from "./models/Membership/Membership.ts";
import Publication from "./models/Publication/Publication.ts";

const { DB_USER, DB_PASS, DB_HOST, DB_PORT} = Deno.env.toObject();
const DB_TYPE = "postgres";
const entities = [
    Politician,
    Party,
    Article,
    Publication,
    Membership
];

export function initTestDBConnection() {
    try{
        return new DataSource({
            type: DB_TYPE,
            database: "test_thesis",
            host: DB_HOST,
            port: +DB_PORT!,
            username: DB_USER,
            password: DB_PASS,
            entities,
            synchronize: true,
            logging: false,
            dropSchema: true
        });
    }
    catch(e){
        if(e.code === "ECONNREFUSED"){
            console.error("Error while connecting to database");
        }
        throw e;
    }
}

export function initMainDBConnection() {
    try{
        return new DataSource({
            type: DB_TYPE,
            database: "main_thesis",
            host: DB_HOST,
            port: parseInt(DB_PORT!),
            username: DB_USER,
            password: DB_PASS,
            entities: entities,
            synchronize: true,
            logging: false,
            dropSchema: true
        });
    }
    catch(e){
        if(e.code === "ECONNREFUSED"){
            console.error("Error while connecting to database");
        }
        throw e;
    }
}