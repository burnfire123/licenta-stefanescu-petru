import Entity, { EntityId } from "../Entity";
import { Column, Entity as TypeOrmEntity, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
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
    @CreateDateColumn()
    createdAt!: Date;
    @UpdateDateColumn()
    updatedAt!: Date;
    constructor(id: EntityId, name: string, url: string, articles: Article[]) {
        super(id);
        this.name = name;
        this.url = url;
        this.articles = articles;
    }
}