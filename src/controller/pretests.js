const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const getPretests = async (req, res) => {
	try {
		const pretests = await sequelize.query("SELECT * FROM pretests", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET pretests berhasil dilakukan",
			data: pretests,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET pretests gagal dilakukan" });
	}
};

const addPretests = async (req, res) => {
	const { course_id, title } = req.body;

	if (!course_id || !title) {
		return res.status(400).json({ message: "course_id dan title wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO pretests
				(course_id, title, description, duration, passing_grade, is_active, created_at, updated_at)
			VALUES
				(:course_id, :title, :description, :duration, :passing_grade, :is_active, NOW(), NOW())`,
			{
				replacements: {
					course_id,
					title,
					description: req.body.description || null,
					duration: req.body.duration || null,
					passing_grade: req.body.passing_grade || null,
					is_active: req.body.is_active ?? true,
				},
			},
		);

		const [pretest] = await sequelize.query(
			"SELECT * FROM pretests WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: pretest,
		});
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "POST pretests gagal dilakukan" });
	}
};

const updatePretests = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM pretests WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "pretest tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };

		await sequelize.query(
			`UPDATE pretests SET
				course_id = :course_id,
				title = :title,
				description = :description,
				duration = :duration,
				passing_grade = :passing_grade,
				is_active = :is_active,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [pretest] = await sequelize.query(
			"SELECT * FROM pretests WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: pretest,
		});
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE pretests gagal dilakukan" });
	}
};

const deletePretests = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM pretests WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "pretest tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "DELETE pretests gagal dilakukan" });
	}
};

module.exports = { getPretests, addPretests, updatePretests, deletePretests };
