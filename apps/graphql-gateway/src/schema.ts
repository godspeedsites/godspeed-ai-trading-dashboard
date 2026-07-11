export const typeDefs = /* GraphQL */ `
  type HealthStatus {
    status: String!
    service: String!
  }

  type Query {
    health: HealthStatus!
  }
`;

export const resolvers = {
  Query: {
    health: () => ({ status: "ok", service: "graphql-gateway" }),
  },
};
