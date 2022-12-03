import { DataTypes, Model } from "https://deno.land/x/denodb/mod.ts";
import Membership from "../Membership/Membership.ts";

export default class Politician extends Model {
    static table = "politicians";
    static timestamps = true;
    static fields = {
        politicianId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: DataTypes.STRING,
        image: DataTypes.STRING
    };

    static memberships() {
        return this.hasMany(Membership);
    }
}