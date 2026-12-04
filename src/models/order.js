"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Order extends Model {
		static associate(models) {
			Order.belongsTo(models.User, { foreignKey: "user_id" });
			Order.belongsTo(models.Course, { foreignKey: "course_id" });
			Order.hasMany(models.Payment, { foreignKey: "order_id" });
		}
	}

	Order.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			order_code: DataTypes.STRING,
			user_id: DataTypes.BIGINT,
			course_id: DataTypes.BIGINT,
			amount: DataTypes.DECIMAL(12, 2),
			status: {
				type: DataTypes.ENUM("pending", "paid", "cancelled", "expired"),
				defaultValue: "pending",
			},
		},
		{
			sequelize,
			modelName: "Order",
			tableName: "orders",
			underscored: true,
		},
	);

	return Order;
};
