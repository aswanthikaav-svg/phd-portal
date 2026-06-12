const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = require('./user')(sequelize, DataTypes);
const Scholar = require('./scholar')(sequelize, DataTypes);
const Guide = require('./guide')(sequelize, DataTypes);
const Admission = require('./admission')(sequelize, DataTypes);
const DAC = require('./dac')(sequelize, DataTypes);
const Viva = require('./viva')(sequelize, DataTypes);
const Colloquium = require('./colloquium')(sequelize, DataTypes);
const Thesis = require('./thesis')(sequelize, DataTypes);
const Notification = require('./notification')(sequelize, DataTypes);

// Associations (basic examples)
User.hasOne(Scholar, { foreignKey: 'userId' });
Scholar.belongsTo(User, { foreignKey: 'userId' });

Guide.hasMany(Scholar, { foreignKey: 'guideId' });
Scholar.belongsTo(Guide, { foreignKey: 'guideId' });

Scholar.hasMany(Admission, { foreignKey: 'scholarId' });
Admission.belongsTo(Scholar, { foreignKey: 'scholarId' });

module.exports = {
  sequelize,
  Sequelize,
  User,
  Scholar,
  Guide,
  Admission,
  DAC,
  Viva,
  Colloquium,
  Thesis,
  Notification,
};
