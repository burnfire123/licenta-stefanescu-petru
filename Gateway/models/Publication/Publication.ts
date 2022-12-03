import { DataTypes, Model } from "https://deno.land/x/denodb/mod.ts";


export default class Publication extends Model{
    static table = "publications";
    static timestamps = true;
    static fields = {
        publicationId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: DataTypes.STRING,
        url: DataTypes.STRING,
        dataSource: DataTypes.STRING
    };
}