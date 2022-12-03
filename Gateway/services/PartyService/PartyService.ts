import Party from "../../models/Party/Party.ts";

export default interface PartyService {
    create(name: string, image: string): Promise<Party>;
    findById(id: number): Promise<Party | undefined>;
    findAll(): Promise<Party[]>;
    update(id: number, name: string, image: string): Promise<Party>;
}