// Experiment 4: Basic GraphQL API using express-graphql
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const PORT = process.env.PORT || 4000;

const students = [
  { id: 1, name: "Aarav Sharma", age: 20, branch: "CSE" },
  { id: 2, name: "Diya Verma", age: 21, branch: "IT" },
  { id: 3, name: "Kabir Singh", age: 19, branch: "CSE" },
];

const schema = buildSchema(`
  type Student {
    id: Int!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    hello: String
    students: [Student]
    student(id: Int!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, branch: String!): Student
  }
`);

const rootValue = {
  hello: () => "Hello from GraphQL API!",
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
  addStudent: ({ name, age, branch }) => {
    const nextId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
    const newStudent = { id: nextId, name, age, branch };
    students.push(newStudent);
    return newStudent;
  },
};

const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true,
  })
);

app.get("/", (req, res) => {
  res.send("GraphQL API is running. Open /graphql for GraphiQL explorer.");
});

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
