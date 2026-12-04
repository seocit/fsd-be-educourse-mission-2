"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("tutors", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			profile_photo: { type: Sequelize.STRING },
			bio: { type: Sequelize.TEXT },
			tutor_name: { type: Sequelize.STRING },
			expertise: { type: Sequelize.STRING },
			company: { type: Sequelize.STRING },
			is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("tutors");
	},
};
