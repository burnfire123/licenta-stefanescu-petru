import { Party } from "../../models/index.ts";
import DenoDBRepo from "../DenoDBRepo.ts";

export default class PartyDenoDBRepo extends DenoDBRepo<Party> {
    async find(id: number): Promise<Party | undefined> {
        const results = await Party.where('party_id', id).get();
        if(results instanceof Array) {
            return results[0];
        }
        return results; 
    }

    findAll(): Promise<Party[]> {
        return Party.all();
    }
}