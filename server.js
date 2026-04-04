const express =require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const graphqlHTTP = require("express-graphql").graphqlHTTP;


const schema = require("./graphql/schema");
const root = require("./graphql/resolver");


dotenv.config();

const app = express();
app.use(express.json());

connectDB();

app.use("/api/routes",require("./routes/userRoutes"));

app.use("/graphql",graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
}));

const port=process.env.PORT||5000;

app.listen(port,()=>{
    console.log(`Server is running at port ${port}`);
});