const bcrypt = require('bcrypt'); 
const { Hooks } = require('sequelize/lib/hooks');
const sequelize = require('./database');
const { DataTypes } = require('sequelize');
const User = sequelize.define('User', {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },        
    password: { 
    type: DataTypes.STRING,
    allowNull: false
  }},{hooks: {
    beforeCreate: async (user) => {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
    }
    }
});
module.exports = User;