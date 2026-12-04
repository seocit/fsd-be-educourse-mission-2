"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Payment extends Model {
		static associate(models) {
			Payment.belongsTo(models.Order, { foreignKey: "order_id" });
		}
	}

	Payment.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			order_id: DataTypes.BIGINT,
			method: DataTypes.STRING,
			provider: DataTypes.STRING,
			provider_transaction_id: DataTypes.STRING,
			amount: DataTypes.DECIMAL(12, 2),
			status: {
				type: DataTypes.ENUM("pending", "paid", "failed", "expired"),
				defaultValue: "pending",
			},
			paid_at: DataTypes.DATE,
			expired_at: DataTypes.DATE,
		},
		{
			sequelize,
			modelName: "Payment",
			tableName: "payments",
			underscored: true,
		},
	);

	return Payment;
};
