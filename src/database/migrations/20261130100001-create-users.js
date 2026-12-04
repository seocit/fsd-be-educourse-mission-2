"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("users", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			profile_photo: { type: Sequelize.STRING },
			full_name: { type: Sequelize.STRING },
			email: { type: Sequelize.STRING },
			phone_number: { type: Sequelize.STRING },
			password: { type: Sequelize.STRING },
			is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("users", ["email"], {
			name: "idx_users_email",
			unique: true,
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("users");
	},
};
