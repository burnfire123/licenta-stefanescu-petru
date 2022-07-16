import Party from "../../models/Party/Party";
import Repo from "../AbstractRepo";

export default interface PartyRepo extends Repo<Party> {
    create(entity: Party): Promise<Party>;
    find(id: number): Promise<Party | undefined>;
    findAll(): Promise<Party[]>;
    update(entity: Party): Promise<Party>;
    delete(id: number): Promise<void>;
}