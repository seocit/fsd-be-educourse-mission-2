const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const getMyCourses = async (req, res) => {
	try {
		const myCourses = await sequelize.query("SELECT * FROM my_courses", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET my_courses berhasil dilakukan",
			data: myCourses,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET my_courses gagal dilakukan" });
	}
};

const addMyCourses = async (req, res) => {
	const { user_id, course_id } = req.body;

	if (!user_id || !course_id) {
		return res.status(400).json({ message: "user_id dan course_id wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO my_courses
				(user_id, course_id, progress, status, created_at, updated_at)
			VALUES
				(:user_id, :course_id, :progress, :status, NOW(), NOW())`,
			{
				replacements: {
					user_id,
					course_id,
					progress: req.body.progress || 0,
					status: req.body.status || "in_progress",
				},
			},
		);

		const [myCourse] = await sequelize.query(
			"SELECT * FROM my_courses WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: myCourse,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "course sudah diambil user ini" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "POST my_courses gagal dilakukan" });
	}
};

const updateMyCourses = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM my_courses WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "my_course tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };

		await sequelize.query(
			`UPDATE my_courses SET
				user_id = :user_id,
				course_id = :course_id,
				progress = :progress,
				status = :status,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [myCourse] = await sequelize.query(
			"SELECT * FROM my_courses WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: myCourse,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "course sudah diambil user ini" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE my_courses gagal dilakukan" });
	}
};

const deleteMyCourses = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM my_courses WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "my_course tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "DELETE my_courses gagal dilakukan" });
	}
};

module.exports = {
	getMyCourses,
	addMyCourses,
	updateMyCourses,
	deleteMyCourses,
};
