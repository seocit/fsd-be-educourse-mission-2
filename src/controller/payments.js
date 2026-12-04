const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const getPayments = async (req, res) => {
	try {
		const payments = await sequelize.query("SELECT * FROM payments", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET payments berhasil dilakukan",
			data: payments,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET payments gagal dilakukan" });
	}
};

const addPayments = async (req, res) => {
	const { order_id, method, amount } = req.body;

	if (!order_id || !method || amount === undefined) {
		return res
			.status(400)
			.json({ message: "order_id, method, dan amount wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO payments
				(order_id, method, provider, provider_transaction_id, amount, status, paid_at, expired_at, created_at, updated_at)
			VALUES
				(:order_id, :method, :provider, :provider_transaction_id, :amount, :status, :paid_at, :expired_at, NOW(), NOW())`,
			{
				replacements: {
					order_id,
					method,
					provider: req.body.provider || null,
					provider_transaction_id: req.body.provider_transaction_id || null,
					amount,
					status: req.body.status || "pending",
					paid_at: req.body.paid_at || null,
					expired_at: req.body.expired_at || null,
				},
			},
		);

		const [payment] = await sequelize.query(
			"SELECT * FROM payments WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: payment,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res
				.status(409)
				.json({ message: "provider_transaction_id sudah dipakai" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "POST payments gagal dilakukan" });
	}
};

const updatePayments = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM payments WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "payment tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };

		await sequelize.query(
			`UPDATE payments SET
				order_id = :order_id,
				method = :method,
				provider = :provider,
				provider_transaction_id = :provider_transaction_id,
				amount = :amount,
				status = :status,
				paid_at = :paid_at,
				expired_at = :expired_at,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [payment] = await sequelize.query(
			"SELECT * FROM payments WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: payment,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res
				.status(409)
				.json({ message: "provider_transaction_id sudah dipakai" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE payments gagal dilakukan" });
	}
};

const deletePayments = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM payments WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "payment tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "DELETE payments gagal dilakukan" });
	}
};

module.exports = {
	getPayments,
	addPayments,
	updatePayments,
	deletePayments,
};
