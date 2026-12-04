"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("pretests", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			course_id: { type: Sequelize.BIGINT },
			title: { type: Sequelize.STRING },
			description: { type: Sequelize.TEXT },
			duration: { type: Sequelize.INTEGER },
			passing_grade: { type: Sequelize.INTEGER },
			is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("pretests", ["course_id"], {
			name: "idx_pretest_course",
		});

		await queryInterface.addConstraint("pretests", {
			fields: ["course_id"],
			type: "foreign key",
			name: "fk_pretest_course",
			references: { table: "courses", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("pretests");
	},
};
