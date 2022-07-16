import Party from "../../models/Party/Party";
import PartyBuilder from "../../models/Party/PartyBuilder";
import PartyRepo from "../../repos/PartyRepo/PartyRepo";
import PoliticianRepo from "../../repos/PoliticianRepo/PoliticianRepo";
import PartyService from "./PartyService";

export default class PartyServiceImpl implements PartyService {
    private partyRepo: PartyRepo;
    private politicianRepo: PoliticianRepo;
    constructor(partyRepo: PartyRepo, politicianRepo: PoliticianRepo){
        this.partyRepo = partyRepo;
        this.politicianRepo = politicianRepo;
    }
    async create(name: string, image: string): Promise<Party>{
        const party = new PartyBuilder().setName(name).setImage(image).build();
        return this.partyRepo.create(party);
    }
    async findById(id: number): Promise<Party | undefined>{
        return this.partyRepo.find(id);
    }
    async findAll(): Promise<Party[]>{
        return this.partyRepo.findAll();
    }
    async update(id: number, name: string, image: string): Promise<Party>{
        const party = await this.findById(id);
        if(party){
            party.name = name;
            party.image = image;
        }
        return this.partyRepo.update(party!!);
    }
}