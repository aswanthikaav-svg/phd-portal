module.exports = (sequelize, DataTypes) => {
  const Notification = sequelize.define('Notification', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID },
    type: { type: DataTypes.STRING },
    message: { type: DataTypes.TEXT },
    meta: { type: DataTypes.JSON },
    read: { type: DataTypes.BOOLEAN, defaultValue: false }
  });
  return Notification;
};
