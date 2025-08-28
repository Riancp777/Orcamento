const express = require("express");
const router = express.Router();
const bcrypt = require('bcrypt');
const User =  require("./User");

router.get("/login", (req, res) => {
  res.render("admin/users/login");
}); 

router.post("/users/create",(req,res) => {
  var email = req.body.email;
  var password = req.body.password;

  var salt = bcrypt.genSaltSync(10);
  var hash = bcrypt.hashSync(password,salt);

  User.create({
    email: email,
    password: hash
  }).then(() => {
    res.redirect("/")
  }).catch((err) => {
    res.redirect("/");
  });

})

module.exports = router;