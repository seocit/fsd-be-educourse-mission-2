"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Pretest extends Model {
		static associate(models) {
			Pretest.belongsTo(models.Course, { foreignKey: "course_id" });
		}
	}

	Pretest.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			course_id: DataTypes.BIGINT,
			title: DataTypes.STRING,
			description: DataTypes.TEXT,
			duration: DataTypes.INTEGER,
			passing_grade: DataTypes.INTEGER,
			is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
		},
		{
			sequelize,
			modelName: "Pretest",
			tableName: "pretests",
			underscored: true,
		},
	);

	return Pretest;
};
