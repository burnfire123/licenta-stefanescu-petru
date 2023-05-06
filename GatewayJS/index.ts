import { Dialect, Sequelize } from "sequelize";
import config from "./config/config.json";
import { acquireDbConnection } from "./utils";

async function main() {
    if (!(["development", "production"].find(val => val === process.env.NODE_ENV))) {
        throw new Error("Wrong environment provided");
    }
    const { NODE_ENV: environment } = process.env;
    const envVariables = config[environment];
    const { database: databaseConfig } = envVariables;
    const dbConnection = await acquireDbConnection(databaseConfig);
}

main();