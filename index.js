const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const session = require("express-session");

const UserController = require("./user/UserController");

// View engine
app.set('view engine', 'ejs');

//Sessions 
app.use(session({ secret: "qualquercoisa", cookie: {maxAge: 100000} }))

//Static
app.use(express.static('public'));

//Body parser
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

app.use(UserController);

app.listen(8080, () => {
    console.log("O servidor está rodando!")
});