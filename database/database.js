const {Sequelize} = require("sequelize");

const connection = new Sequelize('orçamento','root','Rcp9482',{
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = connection;