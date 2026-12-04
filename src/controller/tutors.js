const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const getTutors = async (req, res) => {
	try {
		const tutors = await sequelize.query("SELECT * FROM tutors", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET tutors berhasil dilakukan",
			data: tutors,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET tutors gagal dilakukan" });
	}
};

const addTutors = async (req, res) => {
	const { tutor_name } = req.body;

	if (!tutor_name) {
		return res.status(400).json({ message: "tutor_name wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO tutors
				(profile_photo, bio, tutor_name, expertise, company, is_active, created_at, updated_at)
			VALUES
				(:profile_photo, :bio, :tutor_name, :expertise, :company, :is_active, NOW(), NOW())`,
			{
				replacements: {
					profile_photo: req.body.profile_photo || null,
					bio: req.body.bio || null,
					tutor_name,
					expertise: req.body.expertise || null,
					company: req.body.company || null,
					is_active: req.body.is_active ?? true,
				},
			},
		);

		const [tutor] = await sequelize.query(
			"SELECT * FROM tutors WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: tutor,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "POST tutors gagal dilakukan" });
	}
};

const updateTutors = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM tutors WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "tutor tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };

		await sequelize.query(
			`UPDATE tutors SET
				profile_photo = :profile_photo,
				bio = :bio,
				tutor_name = :tutor_name,
				expertise = :expertise,
				company = :company,
				is_active = :is_active,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [tutor] = await sequelize.query(
			"SELECT * FROM tutors WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: tutor,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "UPDATE tutors gagal dilakukan" });
	}
};

const deleteTutors = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM tutors WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "tutor tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "tutor masih dipakai data lain" });
		}
		console.error(error);
		res.status(500).json({ message: "DELETE tutors gagal dilakukan" });
	}
};

module.exports = { getTutors, addTutors, updateTutors, deleteTutors };
