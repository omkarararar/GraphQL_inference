const {buildSchema}=require("graphql");

const schema=buildSchema(`
    type User{
        id: ID!
        name: String!
        email: String!
    }
    
    type Query{
        getUsers: [User]
    }

    type Mutation{
        createUser(name: String!, email: String!): User
        updateUser(id: ID!, name: String, email: String): User
        deleteUser(id: ID!): String
    }
`);

module.exports=schema;