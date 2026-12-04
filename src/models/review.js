"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Review extends Model {
		static associate(models) {
			Review.belongsTo(models.User, { foreignKey: "user_id" });
			Review.belongsTo(models.Course, { foreignKey: "course_id" });
		}
	}

	Review.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			user_id: DataTypes.BIGINT,
			course_id: DataTypes.BIGINT,
			rating: DataTypes.DECIMAL(3, 2),
			comment: DataTypes.TEXT,
			is_published: { type: DataTypes.BOOLEAN, defaultValue: false },
		},
		{
			sequelize,
			modelName: "Review",
			tableName: "reviews",
			underscored: true,
		},
	);

	return Review;
};
