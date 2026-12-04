"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("payments", {
			id: {
				type: Sequelize.BIGINT,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			order_id: { type: Sequelize.BIGINT },
			method: { type: Sequelize.STRING },
			provider: { type: Sequelize.STRING },
			provider_transaction_id: { type: Sequelize.STRING },
			amount: { type: Sequelize.DECIMAL(12, 2) },
			status: {
				type: Sequelize.ENUM("pending", "paid", "failed", "expired"),
				defaultValue: "pending",
			},
			paid_at: { type: Sequelize.DATE },
			expired_at: { type: Sequelize.DATE },
			created_at: { type: Sequelize.DATE, allowNull: false },
			updated_at: { type: Sequelize.DATE, allowNull: false },
		});

		await queryInterface.addIndex("payments", ["provider_transaction_id"], {
			name: "idx_payments_provider_transaction_id",
			unique: true,
		});
		await queryInterface.addIndex("payments", ["order_id"], {
			name: "idx_payments_order",
		});

		await queryInterface.addConstraint("payments", {
			fields: ["order_id"],
			type: "foreign key",
			name: "fk_payments_order",
			references: { table: "orders", field: "id" },
			onDelete: "RESTRICT",
			onUpdate: "CASCADE",
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("payments");
	},
};
