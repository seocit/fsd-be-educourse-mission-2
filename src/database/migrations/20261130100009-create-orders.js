"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("orders", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			order_code: { type: Sequelize.STRING },
			user_id: { type: Sequelize.BIGINT },
			course_id: { type: Sequelize.BIGINT },
			amount: { type: Sequelize.DECIMAL(12, 2) },
			status: {
				type: Sequelize.ENUM("pending", "paid", "cancelled", "expired"),
				defaultValue: "pending",
			},
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("orders", ["course_id"], {
			name: "idx_orders_course",
		});
		await queryInterface.addIndex("orders", ["order_code"], {
			name: "idx_orders_order_code",
			unique: true,
		});
		await queryInterface.addIndex("orders", ["user_id", "status"], {
			name: "idx_orders_user_status",
		});

		await queryInterface.addConstraint("orders", {
			fields: ["user_id"],
			type: "foreign key",
			name: "fk_orders_user",
			references: { table: "users", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
		await queryInterface.addConstraint("orders", {
			fields: ["course_id"],
			type: "foreign key",
			name: "fk_orders_course",
			references: { table: "courses", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("orders");
	},
};
