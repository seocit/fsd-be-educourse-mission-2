"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class MyCourse extends Model {
		static associate(models) {
			MyCourse.belongsTo(models.User, { foreignKey: "user_id" });
			MyCourse.belongsTo(models.Course, { foreignKey: "course_id" });
		}
	}

	MyCourse.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			user_id: DataTypes.BIGINT,
			course_id: DataTypes.BIGINT,
			progress: DataTypes.DECIMAL(5, 2),
			status: {
				type: DataTypes.ENUM("in_progress", "completed"),
				defaultValue: "in_progress",
			},
		},
		{
			sequelize,
			modelName: "MyCourse",
			tableName: "my_courses",
			underscored: true,
		},
	);

	return MyCourse;
};
