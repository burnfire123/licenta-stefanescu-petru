import { Party } from "../../models/index.ts";
import DenoDBRepo from "../DenoDBRepo.ts";

export default class PartyDenoDBRepo extends DenoDBRepo<Party> {
    find(id: number): Promise<Party | undefined> {
        return Party.find(id);
    }

    findAll(): Promise<Party[]> {
        return Party.all();
    }
}