import { Database, PostgresConnector, Relationships } from "https://deno.land/x/denodb/mod.ts";
import { Article, Membership, Party, Politician, Publication } from "./models/index.ts";

const { DB_USER, DB_PASS, DB_HOST, DB_PORT} = Deno.env.toObject();

function prepareDatabaseObject(database: Database) {
    database.link([Publication, Article, Party, Politician, Membership]);
    Relationships.belongsTo(Membership, Party);
    Relationships.belongsTo(Membership, Politician);
    Relationships.belongsTo(Article, Publication);
}

export async function initMainDBConnection() {
    const connector = new PostgresConnector({
        database: 'main_thesis',
        host: DB_HOST,
        password: DB_PASS,
        port: +DB_PORT,
        username: DB_USER
    });

    const database = new Database(connector);
    prepareDatabaseObject(database);
    await database.sync({ drop: true }); 
    return database;
}

export async function initTestDBConnection() {
    const connector = new PostgresConnector({
        database: 'test_thesis',
        host: DB_HOST,
        password: DB_PASS,
        port: +DB_PORT,
        username: DB_USER
    });

    const database = new Database(connector);
    await prepareDatabaseObject(database);
    await database.sync({ drop: true});
    return database;
}

export const graphqlSchema = `schema {
  query: Query
  mutation: Mutation
}
type Politician {
  politicianId: Int!,
  name: String,
  image: String,
  memberships: [Membership]
}
type Membership {
  membershipId: Int!,
  partyId: Int!,
  politicianId: Int!,
  active: Boolean
}
type Party {
  partyId: Int!,
  name: String,
  image: String,
  memberships: [Membership]
}
type Article {
  articleId: Int!,
  title: String,
  url: String,
  content: [String],
  publication: Publication
}
type Publication {
  publicationId: Int!,
  name: String,
  url: String,
  dataSource: String,
  articles: [Article]
}
type Query {
  politician(id: Int!): Politician,
  politicians: [Politician],
  party(id: Int!): Party,
  parties: [Party],
  articles: [Article],
  publications: [Publication]
}
type Mutation {
  addPolitician(
    name: String!,
    image: String
  ): Politician,
  addParty(
    name: String!,
    image: String
  ): Party,
  saveArticle(
    title: String!,
    url: String,
    content: [String],
    publicationId: Int!
  ): Article,
  addPublication(
    name: String!,
    url: String,
    dataSource: String
  ): Publication
}`;