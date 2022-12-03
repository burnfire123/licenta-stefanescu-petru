import Publication from "../../models/Publication/Publication.ts";
import Repo from "../AbstractRepo.ts";

export default interface PublicationRepo extends Repo<Publication> {
}