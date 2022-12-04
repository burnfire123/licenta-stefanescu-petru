import { graphqlSchema, initMainDBConnection } from "./constants.ts";
import {
  ArticleValidator,
  PartyValidator,
  PoliticianValidator,
  PublicationValidator,
} from "./models/index.ts";
import {
  ArticleDenoDBRepo,
  ArticleRepo,
  PartyDenoDBRepo,
  PartyRepo,
  PoliticianDenoDBRepo,
  PoliticianRepo,
  PublicationDenoDBRepo,
  PublicationRepo,
} from "./repos/index.ts";
import {
  ArticleService,
  ArticleServiceImpl,
  PartyService,
  PartyServiceImpl,
  PoliticianService,
  PoliticianServiceImpl,
  PublicationService,
  PublicationServiceImpl,
} from "./services/index.ts";
import {
  createSchema,
  createYoga,
} from "https://cdn.skypack.dev/graphql-yoga?dts";
import { serve } from "https://deno.land/std@0.157.0/http/server.ts";

async function main() {
  const database = await initMainDBConnection(); 

  const port = Deno.env.get("GATEWAY_PORT") || 3000;
  const DEBUG = Deno.env.get('DEBUG');

  const partyRepo: PartyRepo = new PartyDenoDBRepo(new PartyValidator());
  const politicianRepo: PoliticianRepo = new PoliticianDenoDBRepo(
    new PoliticianValidator(),
  );
  const publicationRepo: PublicationRepo = new PublicationDenoDBRepo(
    new PublicationValidator(),
  );
  const articleRepo: ArticleRepo = new ArticleDenoDBRepo(
    new ArticleValidator(),
  );

  const partyService: PartyService = new PartyServiceImpl(
    partyRepo,
    politicianRepo,
  );
  const politicianService: PoliticianService = new PoliticianServiceImpl(
    politicianRepo,
    partyRepo,
  );
  const publicationService: PublicationService = new PublicationServiceImpl(
    publicationRepo,
  );
  const articleService: ArticleService = new ArticleServiceImpl(
    articleRepo,
    publicationRepo,
  );

  const yoga = createYoga({
    graphqlEndpoint: "/",
    graphiql: !!DEBUG,
    schema: createSchema({
      typeDefs: graphqlSchema, 
      resolvers: {
        Query: {
          politician: (id) => politicianService.findById(id),
          politicians: () => politicianService.getPoliticians(),
          articles: () => articleService.getArticles(),
          publications: ()=>publicationService.getPublications(),
          party: (id) => partyService.findById(id),
          parties: () => partyService.findAll()
        },
        Mutation: {
          addPolitician: (_root, { name, image }) =>
            politicianService.createPolitician(name, image),
          addParty: (_root, { name, image }) => partyService.create(name, image),
          saveArticle: (_root, article) => articleService.saveArticle(article),
          addPublication: (_root, {name, url, dataSource}) => publicationService.addPublication(name, url, dataSource)
        },
      },
    }),
  });

  await serve(yoga, {
    onListen({ port }) {
      console.log(`Graphql server started on port ${port}`);
    },
    port: +port,
  });
  await database.close();
}
main();
