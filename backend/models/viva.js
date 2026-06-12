module.exports = (sequelize, DataTypes) => {
  const Viva = sequelize.define('Viva', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    scholarId: { type: DataTypes.UUID },
    scheduledAt: { type: DataTypes.DATE },
    result: { type: DataTypes.STRING }
  });
  return Viva;
};
