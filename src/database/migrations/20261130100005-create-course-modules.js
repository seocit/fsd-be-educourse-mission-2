"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("course_modules", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			title: { type: Sequelize.STRING },
			description: { type: Sequelize.TEXT },
			course_id: { type: Sequelize.BIGINT },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("course_modules", ["course_id"], {
			name: "idx_modules_course",
		});

		await queryInterface.addConstraint("course_modules", {
			fields: ["course_id"],
			type: "foreign key",
			name: "fk_modules_course",
			references: { table: "courses", field: "id" },
			onDelete: "CASCADE",
			onUpdate: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("course_modules");
	},
};
