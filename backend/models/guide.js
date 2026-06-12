module.exports = (sequelize, DataTypes) => {
  const Guide = sequelize.define('Guide', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    department: { type: DataTypes.STRING }
  });
  return Guide;
};
