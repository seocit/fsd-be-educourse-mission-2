"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("courses", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			title: { type: Sequelize.STRING },
			slug: { type: Sequelize.STRING },
			description: { type: Sequelize.TEXT },
			rating: { type: Sequelize.DECIMAL(3, 2) },
			banner_image: { type: Sequelize.STRING },
			category_id: { type: Sequelize.BIGINT },
			tutor_id: { type: Sequelize.BIGINT },
			price: { type: Sequelize.DECIMAL(12, 2) },
			is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("courses", ["slug"], {
			name: "idx_courses_slug",
			unique: true,
		});
		await queryInterface.addIndex("courses", ["tutor_id"], {
			name: "idx_courses_tutor",
		});
		await queryInterface.addIndex("courses", ["category_id"], {
			name: "idx_courses_category",
		});

		await queryInterface.addConstraint("courses", {
			fields: ["category_id"],
			type: "foreign key",
			name: "fk_courses_category",
			references: { table: "course_categories", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
		await queryInterface.addConstraint("courses", {
			fields: ["tutor_id"],
			type: "foreign key",
			name: "fk_courses_tutor",
			references: { table: "tutors", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("courses");
	},
};
