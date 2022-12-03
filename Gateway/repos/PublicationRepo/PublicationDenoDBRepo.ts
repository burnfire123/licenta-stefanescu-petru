import { Publication } from "../../models/index.ts";
import DenoDBRepo from "../DenoDBRepo.ts";

export default class PublicationDenoDBRepo extends DenoDBRepo<Publication> {
    find(id: number): Promise<Publication | undefined> {
        return Publication.find(id);
    }

    findAll(): Promise<Publication[]> {
        return Publication.all();
    }
}