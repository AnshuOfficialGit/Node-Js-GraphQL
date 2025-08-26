// index.js (CommonJS)
const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const axios = require("axios");

// GraphQL schema
const typeDefs = `
type User {
    id: ID!
    name: String!
    username: String!
    email: String!
    phone: String
    website: String
}
type Todo {
    id: ID!
    title: String!
    completed: Boolean!
    user: User
}
type Query {
    getAllTodos: [Todo]
    getAllUsers: [User]
    getUser(id: ID!): User
}
`;

// Resolvers
const resolvers = {
  Todo: {
    user: async (todo) => {
      // Corrected: use userId instead of id
      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${todo.userId}`
      );
      return response.data;
    },
  },
  Query: {
    getAllTodos: async () => {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos"
      );
      return response.data; // user will be fetched per todo by field resolver
    },
    getAllUsers: async () => {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      return response.data;
    },
    getUser: async (parent, args) => {
      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${args.id}`
      );
      return response.data;
    },
  },
};

// Create Apollo server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start standalone server
(async () => {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 3000 },
  });

  console.log(`🚀 Server ready at ${url}`);
})();
