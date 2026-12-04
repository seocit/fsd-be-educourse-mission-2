"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Tutor extends Model {
		static associate(models) {
			Tutor.hasMany(models.Course, { foreignKey: "tutor_id" });
		}
	}

	Tutor.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			profile_photo: DataTypes.STRING,
			bio: DataTypes.TEXT,
			tutor_name: DataTypes.STRING,
			expertise: DataTypes.STRING,
			company: DataTypes.STRING,
			is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
		},
		{
			sequelize,
			modelName: "Tutor",
			tableName: "tutors",
			underscored: true,
		},
	);

	return Tutor;
};
