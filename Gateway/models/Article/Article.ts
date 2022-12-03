import Entity, { EntityId } from "../Entity.ts";
import { Column, Entity as TypeOrmEntity, ManyToOne } from "npm:typeorm";
import Publication from "../Publication/Publication.ts";

@TypeOrmEntity()
export default class Article extends Entity{
    @Column("text",{
        length: "255"
    })
    title: string;
    @Column("text",{
        array: true
    })
    content: string[];
    @Column("text")
    url: string;
    @Column("timestamp")
    foundDate: Date;
    @ManyToOne(type => Publication, publication => publication.articles, {
        eager: true
    })
    publication: Publication;
    constructor(id: EntityId, publication: Publication, url: string, title: string="", content: string[]=[]) {
        super(id);
        this.title=title;
        this.content=content;
        this.foundDate = new Date();
        this.publication = publication;
        this.url=url;
    }
}