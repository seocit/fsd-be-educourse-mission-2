const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const getMaterials = async (req, res) => {
	try {
		const materials = await sequelize.query("SELECT * FROM materials", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET materials berhasil dilakukan",
			data: materials,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET materials gagal dilakukan" });
	}
};

const addMaterials = async (req, res) => {
	const { title, type, module_id } = req.body;

	if (!title || !type || !module_id) {
		return res
			.status(400)
			.json({ message: "title, type, dan module_id wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO materials
				(title, type, description, content, duration, module_id, created_at, updated_at)
			VALUES
				(:title, :type, :description, :content, :duration, :module_id, NOW(), NOW())`,
			{
				replacements: {
					title,
					type,
					description: req.body.description || null,
					content: req.body.content || null,
					duration: req.body.duration || null,
					module_id,
				},
			},
		);

		const [material] = await sequelize.query(
			"SELECT * FROM materials WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: material,
		});
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "POST materials gagal dilakukan" });
	}
};

const updateMaterials = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM materials WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "material tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };

		await sequelize.query(
			`UPDATE materials SET
				title = :title,
				type = :type,
				description = :description,
				content = :content,
				duration = :duration,
				module_id = :module_id,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [material] = await sequelize.query(
			"SELECT * FROM materials WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: material,
		});
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE materials gagal dilakukan" });
	}
};

const deleteMaterials = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM materials WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "material tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "DELETE materials gagal dilakukan" });
	}
};

module.exports = { getMaterials, addMaterials, updateMaterials, deleteMaterials };
