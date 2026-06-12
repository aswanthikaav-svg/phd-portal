module.exports = (sequelize, DataTypes) => {
  const Scholar = sequelize.define('Scholar', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID, allowNull: false },
    enrollmentNo: { type: DataTypes.STRING },
    program: { type: DataTypes.STRING },
    admissionStatus: { type: DataTypes.STRING, defaultValue: 'pending' }
  });
  return Scholar;
};
