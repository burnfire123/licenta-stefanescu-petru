import { initMainDBConnection } from "./constants.ts";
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
  await initMainDBConnection();

  const port = Deno.env.get("GATEWAY_PORT") || 3000;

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
    graphiql: true,
    schema: createSchema({
      typeDefs: `
            type Query {
              hello: String!,
              politicians: [Politician]
            }

            type Mutation {
                addPolitician(
                    name: String!,
                    image: String
                  ): Politician
            }

            type Politician {
                politicianId: Int!,
                name: String!,
                image: String
            }
          `,
      resolvers: {
        Query: {
          hello: () => "Hello world!",
          politicians: () => politicianService.getPoliticians()
        },
        Mutation: {
            addPolitician: (_root, {name, image}) => politicianService.createPolitician(name, image)
        }
      },
    }),
  });

  serve(yoga, {
    onListen({ port }) {
      console.log(`Graphql server started on port ${port}`);
    },
    port: +port
  });
}
main();
