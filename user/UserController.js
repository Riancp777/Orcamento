const express = require("express");
const router = express.Router();
const bcrypt = require('bcrypt');
const User =  require("./User");

router.get("/login", (req, res) => {
  res.render("admin/users/login");
}); 

router.get("/home",(req,res) => {
  res.render("home");
});

router.get("/",(req,res) => {
  res.send("Teste");
}); 

 
router.post("/users/create",(req,res) => {
  var email = req.body.email;
  var password = req.body.password;

  var salt = bcrypt.genSaltSync(10);
  var hash = bcrypt.hashSync(password,salt);

  User.findOne({where: {email: email}}).then(user => {
    if(user == undefined){

    User.create({
      email: email,
      password: hash
    }).then(() => {
      res.redirect("/home")
    }).catch((err) => {
      res.redirect("/login");
    });

    }else{
      res.redirect("/");
    }
  });
});  

router.get("/logout", (req,res) => {
  req.session.user = undefined;
  res.redirect("/");
});

module.exports = router;