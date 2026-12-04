"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Course extends Model {
		static associate(models) {
			Course.belongsTo(models.CourseCategory, { foreignKey: "category_id" });
			Course.belongsTo(models.Tutor, { foreignKey: "tutor_id" });
			Course.hasMany(models.CourseModule, { foreignKey: "course_id" });
			Course.hasMany(models.Pretest, { foreignKey: "course_id" });
			Course.hasMany(models.MyCourse, { foreignKey: "course_id" });
			Course.hasMany(models.Order, { foreignKey: "course_id" });
			Course.hasMany(models.Review, { foreignKey: "course_id" });
		}
	}

	Course.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			title: DataTypes.STRING,
			slug: DataTypes.STRING,
			description: DataTypes.TEXT,
			rating: DataTypes.DECIMAL(3, 2),
			banner_image: DataTypes.STRING,
			category_id: DataTypes.BIGINT,
			tutor_id: DataTypes.BIGINT,
			price: DataTypes.DECIMAL(12, 2),
			is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
		},
		{
			sequelize,
			modelName: "Course",
			tableName: "courses",
			underscored: true,
		},
	);

	return Course;
};
