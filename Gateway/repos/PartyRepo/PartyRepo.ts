import Party from "../../models/Party/Party.ts";
import Repo from "../AbstractRepo.ts";

export default interface PartyRepo extends Repo<Party> {
    create(entity: Party): Promise<Party>;
    find(id: number): Promise<Party | undefined>;
    findAll(): Promise<Party[]>;
    update(entity: Party): Promise<Party>;
    delete(id: number): Promise<void>;
}