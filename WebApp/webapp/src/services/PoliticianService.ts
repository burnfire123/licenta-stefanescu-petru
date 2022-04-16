import PoliticianEntity from "../models/Politician/PoliticianEntity";
import Service from "./Service";

export default class PoliticianService extends Service{
    constructor(public API_URL: string){
        super(API_URL);
    }
    async getPoliticians(): Promise<PoliticianEntity[]>{
        return fetch(`${this.API_URL}/politician`, {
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