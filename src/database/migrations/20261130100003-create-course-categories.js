"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("course_categories", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			category_name: { type: Sequelize.STRING },
			slug: { type: Sequelize.STRING },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("course_categories", ["slug"], {
			name: "idx_course_categories_slug",
			unique: true,
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("course_categories");
	},
};
