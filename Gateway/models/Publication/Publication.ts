import Entity, { EntityId } from "../Entity.ts";
import { Column, Entity as TypeOrmEntity, OneToMany, CreateDateColumn, UpdateDateColumn } from "npm:typeorm";
import Article from "../Article/Article.ts";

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
    @CreateDateColumn({
        type: "timestamp",
    })
    createdAt!: Date;
    @UpdateDateColumn({
        type: "timestamp",
    })
    updatedAt!: Date;
    @Column({
        type: "text",
        nullable: false,
        default: "manual"
    })
    dataSource: string;
    constructor(id: EntityId, name: string, url: string, articles: Article[], dataSource: string) {
        super(id);
        this.name = name;
        this.url = url;
        this.articles = articles;
        this.dataSource = dataSource;
    }
}