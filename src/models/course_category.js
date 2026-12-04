"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class CourseCategory extends Model {
		static associate(models) {
			CourseCategory.hasMany(models.Course, { foreignKey: "category_id" });
		}
	}

	CourseCategory.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			category_name: DataTypes.STRING,
			slug: DataTypes.STRING,
		},
		{
			sequelize,
			modelName: "CourseCategory",
			tableName: "course_categories",
			underscored: true,
		},
	);

	return CourseCategory;
};
