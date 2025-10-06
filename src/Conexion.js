const { Sequelize } = require("sequelize");

const sequelize = new Sequelize('botcito_usuarios', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

async function textConexion(){
    try{
        await sequelize.authenticate();
        console.log('Conexion exitosa');
    } catch(error){
        console.log('Conexion perdida: ', error); 
    }
}

textConexion();

module.exports = sequelize;