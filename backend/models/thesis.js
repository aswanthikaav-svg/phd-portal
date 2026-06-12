module.exports = (sequelize, DataTypes) => {
  const Thesis = sequelize.define('Thesis', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    scholarId: { type: DataTypes.UUID },
    title: { type: DataTypes.STRING },
    fileUrl: { type: DataTypes.STRING },
    status: { type: DataTypes.STRING }
  });
  return Thesis;
};
