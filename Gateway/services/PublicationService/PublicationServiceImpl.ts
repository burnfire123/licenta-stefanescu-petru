import Publication from "../../models/Publication/Publication.ts";
import PublicationRepo from "../../repos/PublicationRepo/PublicationRepo.ts";
import PublicationService from "./PublicationService.ts";

export default class PublicationServiceImpl implements PublicationService{
    private publicationRepo: PublicationRepo;
    constructor(publicationRepo: PublicationRepo){
        this.publicationRepo = publicationRepo;
    }
    addPublication(name: string, url: string, dataSource: string): Promise<Publication> {
        const publication = new Publication();
        publication.name = name;
        publication.url = url;
        publication.dataSource = dataSource;
        return this.publicationRepo.create(publication);
    }
    getPublications(): Promise<Publication[]> {
        return this.publicationRepo.findAll();
    }

}