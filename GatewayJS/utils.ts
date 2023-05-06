import { Dialect, Options, Sequelize } from "sequelize";

export async function acquireDbConnection(options: {
    database: string,
    username: string,
    password: string,
    dialect: string
}) {
    const dbConnection = new Sequelize(options.database, options.username, options.password, {
        dialect: options.dialect as Dialect
    });
    await dbConnection.authenticate();
    return dbConnection;
}