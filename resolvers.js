
const data = {
    authors: [
        {
            id: "1",
            name: "J.K. Rowling",
            age: 58,
            bookId: ["101"]
        },
        {
            id: "2",
            name: "George R.R. Martin",
            age: 75,
            bookId: ["102"]
        },
        {
            id: "3",
            name: "J.R.R. Tolkien",
            age: 81,
            bookId: ["103", "104"]
        }
    ],
    books: [
        {
            id: "101",
            title: "Harry Potter and the Sorcerer's Stone",
            genre: "Fantasy",
            authorId: "1"
        },
        {
            id: "102",
            title: "A Game of Thrones",
            genre: "Fantasy",
            authorId: "2"
        },
        {
            id: "103",
            title: "The Hobbit",
            genre: "Fantasy",
            authorId: "3"
        },
        {
            id: "104",
            title: "The Rise of the Dragon",
            genre: "Fantasy",
            authorId: "3"
        }
    ]

}



export const resolvers = {
    Book: {
        author: (parent) => {
            return data.authors.find(author => author.id === parent.authorId);
        }
    },
    Author: {
        books:(parent)=>{
            return data.books.filter(book => parent.bookId.includes(book.id));
        }
    },
    Query: {
        authors: () => {
            return data.authors;

        },
        books: () => {
            return data.books;
        }
    },
    Mutation :{
         addBook:(parent , args )=>{
            const newBook = {
                id: String(data.books.length + 101),
                title: args.title,
                genre: args.genre,
                authorId: args.authorId
            };
            data.books.push(newBook);
            return newBook;
        },
        addAuthor: (parent, args) => {
            const newAuthor = {
                id: String(data.authors.length + 1),
                name: args.name,
                age: args.age
            };
            data.authors.push(newAuthor);
            return newAuthor;
        }
    }
}
