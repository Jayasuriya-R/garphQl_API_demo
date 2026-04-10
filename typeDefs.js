export const typeDefs = `#graphql
 
type Author {
  id: ID!
  name: String!
  books:[Book]
}

type Book {
  id: ID!
  title: String!
  genre: String
  author: Author
}

type Query {
  authors: [Author]
  books: [Book]
}

type Mutation {
  addBook(title: String!, genre: String): Book
  addAuthor(name: String!, age: Int!): Author
}
`