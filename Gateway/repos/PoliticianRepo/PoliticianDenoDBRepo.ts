import { Politician } from "../../models/index.ts";
import DenoDBRepo from "../DenoDBRepo.ts";

export default class PoliticianDenoDBRepo extends DenoDBRepo<Politician> {
    find(id: number): Promise<Politician | undefined> {
        return Politician.find(id);
    }

    findAll(): Promise<Politician[]> {
        return Politician.all();
    }
}