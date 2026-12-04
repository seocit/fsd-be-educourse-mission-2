const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const getCourseModules = async (req, res) => {
	try {
		const modules = await sequelize.query("SELECT * FROM course_modules", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET course_modules berhasil dilakukan",
			data: modules,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET course_modules gagal dilakukan" });
	}
};

const addCourseModules = async (req, res) => {
	const { title, course_id } = req.body;

	if (!title || !course_id) {
		return res.status(400).json({ message: "title dan course_id wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO course_modules
				(title, description, course_id, created_at, updated_at)
			VALUES
				(:title, :description, :course_id, NOW(), NOW())`,
			{
				replacements: {
					title,
					description: req.body.description || null,
					course_id,
				},
			},
		);

		const [module] = await sequelize.query(
			"SELECT * FROM course_modules WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: module,
		});
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "POST course_modules gagal dilakukan" });
	}
};

const updateCourseModules = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM course_modules WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "module tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };

		await sequelize.query(
			`UPDATE course_modules SET
				title = :title,
				description = :description,
				course_id = :course_id,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [module] = await sequelize.query(
			"SELECT * FROM course_modules WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: module,
		});
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE course_modules gagal dilakukan" });
	}
};

const deleteCourseModules = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM course_modules WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "module tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "DELETE course_modules gagal dilakukan" });
	}
};

module.exports = {
	getCourseModules,
	addCourseModules,
	updateCourseModules,
	deleteCourseModules,
};
