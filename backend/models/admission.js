module.exports = (sequelize, DataTypes) => {
  const Admission = sequelize.define('Admission', {
    id: { type: DataTypes.STRING(36), defaultValue: DataTypes.UUIDV4, primaryKey: true },
    scholarId: { type: DataTypes.STRING(36), allowNull: false },
    department: { type: DataTypes.STRING(255), allowNull: true },
    researchArea: { type: DataTypes.STRING(512), allowNull: true },
    guidePreference: { type: DataTypes.STRING(255), allowNull: true },
    proposalFile: { type: DataTypes.STRING(1024), allowNull: true },
    status: { type: DataTypes.ENUM('Pending','Approved','Rejected'), defaultValue: 'Pending' },
  }, {
    timestamps: true,
    tableName: 'Admissions'
  });
  return Admission;
};
