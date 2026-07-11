import { createServer } from "node:http";
import { createSchema, createYoga } from "graphql-yoga";
import { resolvers, typeDefs } from "./schema.js";

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
});

const port = Number(process.env.PORT ?? 4000);
const server = createServer(yoga);
server.listen(port, () => {
  console.log(`graphql-gateway listening on http://localhost:${port}/graphql`);
});
