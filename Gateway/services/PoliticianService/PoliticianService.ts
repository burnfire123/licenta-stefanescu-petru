import Politician from "../../models/Politician/Politician";

export default interface PoliticianService {
    createPolitician(name: string, image: string): Promise<Politician>;
    findById(id: number): Promise<Politician | undefined>;
    getPoliticians(): Promise<Politician[]>;
    updatePolitician(id: number, name: string, image: string): Promise<Politician>;
}