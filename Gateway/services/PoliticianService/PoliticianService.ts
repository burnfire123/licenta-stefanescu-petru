import Politician from "../../models/Politician/Politician";

export default interface PoliticianService {
    create(name: string, image: string): Promise<Politician>;
    findById(id: number): Promise<Politician | undefined>;
    findAll(): Promise<Politician[]>;
    update(id: number, name: string, image: string): Promise<Politician>;
}