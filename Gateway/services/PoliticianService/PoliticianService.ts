import Politician from "../../models/Politician/Politician.ts";

export default interface PoliticianService {
    createPolitician(name: string, image: string): Promise<Politician>;
    findById(id: number): Promise<Politician | undefined>;
    getPoliticians(): Promise<Politician[]>;
    updatePolitician(id: number, name: string, image: string): Promise<Politician>;
}