const bcrypt = require("bcrypt");
const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const USER_COLUMNS =
	"id, profile_photo, full_name, email, phone_number, is_active, created_at, updated_at";

const getUsers = async (req, res) => {
	try {
		const users = await sequelize.query(`SELECT ${USER_COLUMNS} FROM users`, {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET users berhasil dilakukan",
			data: users,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET users gagal dilakukan" });
	}
};

const addUsers = async (req, res) => {
	const { email, password } = req.body;

	if (!email || !password) {
		return res.status(400).json({ message: "email dan password wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO users
				(profile_photo, full_name, email, phone_number, password, is_active, created_at, updated_at)
			VALUES
				(:profile_photo, :full_name, :email, :phone_number, :password, :is_active, NOW(), NOW())`,
			{
				replacements: {
					profile_photo: req.body.profile_photo || null,
					full_name: req.body.full_name || null,
					email,
					phone_number: req.body.phone_number || null,
					password: await bcrypt.hash(password, 10),
					is_active: req.body.is_active ?? true,
				},
			},
		);

		const [user] = await sequelize.query(
			`SELECT ${USER_COLUMNS} FROM users WHERE id = :id`,
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: user,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "data sudah ada" });
		}
		console.error(error);
		res.status(500).json({ message: "POST users gagal dilakukan" });
	}
};

const updateUsers = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM users WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "user tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };
		if (req.body.password) {
			data.password = await bcrypt.hash(req.body.password, 10);
		}

		await sequelize.query(
			`UPDATE users SET
				profile_photo = :profile_photo,
				full_name = :full_name,
				email = :email,
				phone_number = :phone_number,
				password = :password,
				is_active = :is_active,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [user] = await sequelize.query(
			`SELECT ${USER_COLUMNS} FROM users WHERE id = :id`,
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: user,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "data sudah ada" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE users gagal dilakukan" });
	}
};

const deleteUsers = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM users WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "user tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "user masih dipakai data lain" });
		}
		console.error(error);
		res.status(500).json({ message: "DELETE users gagal dilakukan" });
	}
};

module.exports = { getUsers, addUsers, updateUsers, deleteUsers };
