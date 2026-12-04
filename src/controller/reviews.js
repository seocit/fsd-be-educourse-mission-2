const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const isValidId = (id) => Number.isInteger(Number(id));

const getReviews = async (req, res) => {
	try {
		const reviews = await sequelize.query("SELECT * FROM reviews", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET reviews berhasil dilakukan",
			data: reviews,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET reviews gagal dilakukan" });
	}
};

const addReviews = async (req, res) => {
	const { user_id, course_id, rating } = req.body;

	if (!user_id || !course_id || rating === undefined) {
		return res
			.status(400)
			.json({ message: "user_id, course_id, dan rating wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO reviews
				(user_id, course_id, rating, comment, is_published, created_at, updated_at)
			VALUES
				(:user_id, :course_id, :rating, :comment, :is_published, NOW(), NOW())`,
			{
				replacements: {
					user_id,
					course_id,
					rating,
					comment: req.body.comment || null,
					is_published: req.body.is_published ?? false,
				},
			},
		);

		const [review] = await sequelize.query(
			"SELECT * FROM reviews WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: review,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res
				.status(409)
				.json({ message: "user sudah memberi review untuk course ini" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "POST reviews gagal dilakukan" });
	}
};

const updateReviews = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM reviews WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "review tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };

		await sequelize.query(
			`UPDATE reviews SET
				user_id = :user_id,
				course_id = :course_id,
				rating = :rating,
				comment = :comment,
				is_published = :is_published,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [review] = await sequelize.query(
			"SELECT * FROM reviews WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: review,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res
				.status(409)
				.json({ message: "user sudah memberi review untuk course ini" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE reviews gagal dilakukan" });
	}
};

const deleteReviews = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM reviews WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "review tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "DELETE reviews gagal dilakukan" });
	}
};

module.exports = { getReviews, addReviews, updateReviews, deleteReviews };
