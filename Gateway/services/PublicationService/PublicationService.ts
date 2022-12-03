import Publication from "../../models/Publication/Publication.ts";

export default interface PublicationService {
    getPublications(): Promise<Publication[]>;
    addPublication(name: string, url: string, dataSource: string): Promise<Publication>;
}