import PartyEntity from "../models/Party/PartyEntity";
import Service from "./Service";

export default class PartyService extends Service{
    constructor(public API_URL: string){
        super(API_URL);
    }
    async getParties(): Promise<PartyEntity[]>{
        return fetch(`${this.API_URL}/party`, {
            method: "GET",
            mode: "cors", 
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Access-Control-Allow-Origin": "*"
            }
        }).then(response=>response.json());
    }
}