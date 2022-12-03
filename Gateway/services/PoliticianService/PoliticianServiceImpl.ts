import Politician from "../../models/Politician/Politician.ts";
import PoliticianBuilder from "../../models/Politician/PoliticianBuilder.ts";
import PartyRepo from "../../repos/PartyRepo/PartyRepo.ts";
import PoliticianRepo from "../../repos/PoliticianRepo/PoliticianRepo.ts";
import PoliticianService from "./PoliticianService.ts";

export default class PoliticianServiceImpl implements PoliticianService {
    private politicianRepo: PoliticianRepo;
    private partyRepo: PartyRepo;
    constructor(politicianRepo: PoliticianRepo, partyRepo: PartyRepo){
        this.politicianRepo = politicianRepo;
        this.partyRepo = partyRepo;
    }
    public async createPolitician(name: string, image: string): Promise<Politician>{
        const politician = new PoliticianBuilder().setName(name).setImage(image).build();
        return this.politicianRepo.create(politician);
    }
    public async findById(id: number): Promise<Politician | undefined>{
        return this.politicianRepo.find(id);
    }
    public async getPoliticians(): Promise<Politician[]>{
        return this.politicianRepo.findAll();
    }
    public async updatePolitician(id: number, name: string, image: string): Promise<Politician>{
        const politician = await this.politicianRepo.find(id);
        if(politician){
            politician.name = name;
            politician.image = image;
        }
        return this.politicianRepo.update(politician!!);
    }
}