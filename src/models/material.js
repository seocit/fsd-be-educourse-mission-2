"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
	class Material extends Model {
		static associate(models) {
			Material.belongsTo(models.CourseModule, { foreignKey: "module_id" });
		}
	}

	Material.init(
		{
			id: {
				type: DataTypes.BIGINT,
				primaryKey: true,
				autoIncrement: true,
			},
			title: DataTypes.STRING,
			type: DataTypes.STRING,
			description: DataTypes.TEXT,
			content: DataTypes.TEXT,
			duration: DataTypes.INTEGER,
			module_id: DataTypes.BIGINT,
		},
		{
			sequelize,
			modelName: "Material",
			tableName: "materials",
			underscored: true,
		},
	);

	return Material;
};
