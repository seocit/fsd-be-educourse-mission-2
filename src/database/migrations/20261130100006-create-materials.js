"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("materials", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			title: { type: Sequelize.STRING },
			type: { type: Sequelize.STRING },
			description: { type: Sequelize.TEXT },
			content: { type: Sequelize.TEXT },
			duration: { type: Sequelize.INTEGER },
			module_id: { type: Sequelize.BIGINT },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("materials", ["module_id"], {
			name: "idx_materials_module",
		});

		await queryInterface.addConstraint("materials", {
			fields: ["module_id"],
			type: "foreign key",
			name: "fk_materials_module",
			references: { table: "course_modules", field: "id" },
			onDelete: "CASCADE",
			onUpdate: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("materials");
	},
};
