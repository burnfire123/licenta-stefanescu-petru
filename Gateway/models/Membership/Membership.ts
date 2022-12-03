import { DataTypes, Model } from "https://deno.land/x/denodb/mod.ts";

export default class Membership extends Model{
    static table = "memberships";
    static timestamps = true;
    static fields = {
        membershipId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        active: DataTypes.BOOLEAN
    };
}