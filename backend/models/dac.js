module.exports = (sequelize, DataTypes) => {
  const DAC = sequelize.define('DAC', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    scholarId: { type: DataTypes.UUID },
    members: { type: DataTypes.JSON },
    status: { type: DataTypes.STRING, defaultValue: 'nominated' }
  });
  return DAC;
};
