import Politician from "../../models/Politician/Politician.ts";
import Repo from "../AbstractRepo.ts";

export default interface PoliticianRepo extends Repo<Politician> {
}