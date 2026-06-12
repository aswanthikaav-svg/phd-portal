module.exports = (sequelize, DataTypes) => {
  const Colloquium = sequelize.define('Colloquium', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    scholarId: { type: DataTypes.UUID },
    scheduledAt: { type: DataTypes.DATE },
    status: { type: DataTypes.STRING }
  });
  return Colloquium;
};
