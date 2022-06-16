import Entity, { EntityId } from "../Entity";
import { Column, ManyToOne, Entity as TypeOrmEntity, OneToMany } from "typeorm";
import Article from "../Article/Article";

@TypeOrmEntity()
export default class Publication extends Entity{
    @Column({
        type: "text",
        nullable: false
    })
    name: string;
    @Column({
        type: "text",
        nullable: false
    })
    url: string;
    @OneToMany(type => Article, article => article.publication)
    articles: Article[];
    constructor(id: EntityId, name: string, url: string, articles: Article[]) {
        super(id);
        this.name = name;
        this.url = url;
        this.articles = articles;
    }
}