"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("reviews", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			user_id: { type: Sequelize.BIGINT },
			course_id: { type: Sequelize.BIGINT },
			rating: { type: Sequelize.DECIMAL(3, 2) },
			comment: { type: Sequelize.TEXT },
			is_published: { type: Sequelize.BOOLEAN, defaultValue: false },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("reviews", ["user_id", "course_id"], {
			name: "idx_reviews_user_course",
			unique: true,
		});

		await queryInterface.addConstraint("reviews", {
			fields: ["user_id"],
			type: "foreign key",
			name: "fk_reviews_user",
			references: { table: "users", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
		await queryInterface.addConstraint("reviews", {
			fields: ["course_id"],
			type: "foreign key",
			name: "fk_reviews_course",
			references: { table: "courses", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("reviews");
	},
};
