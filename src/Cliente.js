const { DataTypes } = require("sequelize");
const sequelize = require('./Conexion.js');

const Cliente = sequelize.define(
  'Cliente',
  {
    // Model attributes are defined here
    nro_whatsapp: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    nombre: {
      type: DataTypes.STRING(50),
    },
    saldo: {
      type: DataTypes.DECIMAL(12,2),
    },
    pais: {
      type: DataTypes.STRING(50),
    },
  },
  {
    // Other model options go here
  },
);

Cliente.sync()
module.exports = Cliente;
