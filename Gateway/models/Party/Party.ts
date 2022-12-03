import { DataTypes, Model } from "https://deno.land/x/denodb/mod.ts";
import Membership from '../Membership/Membership.ts';

export default class Party extends Model {
    static table = "parties";
    static timestamps = true;
    static fields = {
        partyId: {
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