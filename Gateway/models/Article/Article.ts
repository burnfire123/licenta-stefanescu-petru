import Publication from "../Publication/Publication.ts";
import { DataTypes, Model } from 'https://deno.land/x/denodb/mod.ts';

export default class Article extends Model{
    static table = "articles";
    static timestamps = true;
    static fields = {
        articleId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        title: DataTypes.STRING,
        url: DataTypes.STRING,
        content: {
            type: DataTypes.STRING
        }
    };

    static publication() {
        return this.hasOne(Publication);
    }


}