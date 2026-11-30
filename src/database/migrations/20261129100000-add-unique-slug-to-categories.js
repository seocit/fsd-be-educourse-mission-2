"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface) {
		await queryInterface.addIndex("Categories", ["slug"], { unique: true });
	},

	async down(queryInterface) {
		await queryInterface.removeIndex("Categories", ["slug"]);
	},
};
