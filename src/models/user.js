"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class User extends Model {
		static associate(models) {
			User.hasMany(models.MyCourse, { foreignKey: "user_id" });
			User.hasMany(models.Order, { foreignKey: "user_id" });
			User.hasMany(models.Review, { foreignKey: "user_id" });
		}
	}

	User.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			profile_photo: DataTypes.STRING,
			full_name: DataTypes.STRING,
			email: DataTypes.STRING,
			phone_number: DataTypes.STRING,
			password: DataTypes.STRING,
			is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
		},
		{
			sequelize,
			modelName: "User",
			tableName: "users",
			underscored: true,
		},
	);

	return User;
};
