const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const makeOrderCode = () =>
	`ORD-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

const getOrders = async (req, res) => {
	try {
		const orders = await sequelize.query("SELECT * FROM orders", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET orders berhasil dilakukan",
			data: orders,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET orders gagal dilakukan" });
	}
};

const addOrders = async (req, res) => {
	const { user_id, course_id, amount } = req.body;

	if (!user_id || !course_id || amount === undefined) {
		return res
			.status(400)
			.json({ message: "user_id, course_id, dan amount wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO orders
				(order_code, user_id, course_id, amount, status, created_at, updated_at)
			VALUES
				(:order_code, :user_id, :course_id, :amount, :status, NOW(), NOW())`,
			{
				replacements: {
					order_code: req.body.order_code || makeOrderCode(),
					user_id,
					course_id,
					amount,
					status: req.body.status || "pending",
				},
			},
		);

		const [order] = await sequelize.query(
			"SELECT * FROM orders WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: order,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "order_code sudah dipakai" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "POST orders gagal dilakukan" });
	}
};

const updateOrders = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM orders WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "order tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };

		await sequelize.query(
			`UPDATE orders SET
				order_code = :order_code,
				user_id = :user_id,
				course_id = :course_id,
				amount = :amount,
				status = :status,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [order] = await sequelize.query(
			"SELECT * FROM orders WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: order,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "order_code sudah dipakai" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE orders gagal dilakukan" });
	}
};

const deleteOrders = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM orders WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "order tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "order masih dipakai data lain" });
		}
		console.error(error);
		res.status(500).json({ message: "DELETE orders gagal dilakukan" });
	}
};

module.exports = { getOrders, addOrders, updateOrders, deleteOrders };
