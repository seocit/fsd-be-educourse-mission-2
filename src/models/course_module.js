"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class CourseModule extends Model {
		static associate(models) {
			CourseModule.belongsTo(models.Course, { foreignKey: "course_id" });
			CourseModule.hasMany(models.Material, { foreignKey: "module_id" });
		}
	}

	CourseModule.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			title: DataTypes.STRING,
			description: DataTypes.TEXT,
			course_id: DataTypes.BIGINT,
		},
		{
			sequelize,
			modelName: "CourseModule",
			tableName: "course_modules",
			underscored: true,
		},
	);

	return CourseModule;
};
