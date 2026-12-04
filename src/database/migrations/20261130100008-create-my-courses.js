"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("my_courses", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			user_id: { type: Sequelize.BIGINT },
			course_id: { type: Sequelize.BIGINT },
			progress: { type: Sequelize.DECIMAL(5, 2) },
			status: {
				type: Sequelize.ENUM("in_progress", "completed"),
				defaultValue: "in_progress",
			},
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("my_courses", ["course_id"], {
			name: "idx_my_courses_course",
		});
		await queryInterface.addIndex("my_courses", ["user_id", "course_id"], {
			name: "idx_my_courses_user_courses",
			unique: true,
		});

		await queryInterface.addConstraint("my_courses", {
			fields: ["user_id"],
			type: "foreign key",
			name: "fk_my_courses_user",
			references: { table: "users", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
		await queryInterface.addConstraint("my_courses", {
			fields: ["course_id"],
			type: "foreign key",
			name: "fk_my_courses_course",
			references: { table: "courses", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("my_courses");
	},
};
