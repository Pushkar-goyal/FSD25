# Experiment 4 — Basic GraphQL API (`express-graphql`)

Sets up a GraphQL server using **Express 4**, **`express-graphql`**, and **`graphql`** with GraphiQL enabled at `/graphql`.

> Uses `express@^4.21.2` and `graphql@^15.8.0` because `express-graphql@0.12.0` targets Express 4 and GraphQL 15 peer dependencies.

## Install & Run
```bash
npm install
npm start
```
Open `http://localhost:4000/graphql` in your browser.

## Sample Queries
```graphql
{
  hello
  students {
    id
    name
    age
    branch
  }
}
```

```graphql
mutation {
  addStudent(name: "Meera Nair", age: 22, branch: "ECE") {
    id
    name
    age
    branch
  }
}
```
