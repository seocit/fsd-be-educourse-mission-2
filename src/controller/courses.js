const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");
const slugify = require("slugify");

const makeSlug = (title) => slugify(title, { lower: true, strict: true });

const isValidId = (id) => Number.isInteger(Number(id));

const getCourses = async (req, res) => {
	try {
		const courses = await sequelize.query("SELECT * FROM courses", {
			type: QueryTypes.SELECT,
		});

		res.status(200).json({
			message: "GET courses berhasil dilakukan",
			data: courses,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET courses gagal dilakukan" });
	}
};

const addCourses = async (req, res) => {
	const { title } = req.body;

	if (!title) {
		return res.status(400).json({ message: "title wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			`INSERT INTO courses(title, slug, description, rating, banner_image, category_id, tutor_id, price, is_active, created_at, updated_at)
			VALUES(:title, :slug, :description, :rating, :banner_image, :category_id, :tutor_id, :price, :is_active, NOW(), NOW())`,
			{
				replacements: {
					title,
					slug: req.body.slug || makeSlug(title),
					description: req.body.description || null,
					rating: req.body.rating || null,
					banner_image: req.body.banner_image || null,
					category_id: req.body.category_id || null,
					tutor_id: req.body.tutor_id || null,
					price: req.body.price || null,
					is_active: req.body.is_active ?? true,	
				},
			},
		);

		const [course] = await sequelize.query(
			"SELECT * FROM courses WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: course,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "slug sudah dipakai" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "POST courses gagal dilakukan" });
	}
};

const updateCourses = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT * FROM courses WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "course tidak ditemukan" });
		}

		const data = { ...existing, ...req.body };
		if (req.body.title && !req.body.slug) {
			data.slug = makeSlug(req.body.title);
		}

		await sequelize.query(
			`UPDATE courses SET
				title = :title,
				slug = :slug,
				description = :description,
				rating = :rating,
				banner_image = :banner_image,
				category_id = :category_id,
				tutor_id = :tutor_id,
				price = :price,
				is_active = :is_active,
				updated_at = NOW()
			WHERE id = :id`,
			{ replacements: { ...data, id } },
		);

		const [course] = await sequelize.query(
			"SELECT * FROM courses WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: course,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "slug sudah dipakai" });
		}
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "relasi tidak valid" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE courses gagal dilakukan" });
	}
};

const deleteCourses = async (req, res) => {
	const { id } = req.params;

	if (!isValidId(id)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM courses WHERE id = :id",
			{ replacements: { id } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "course tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		if (error.name === "SequelizeForeignKeyConstraintError") {
			return res.status(400).json({ message: "course masih dipakai data lain" });
		}
		console.error(error);
		res.status(500).json({ message: "DELETE courses gagal dilakukan" });
	}
};

module.exports = { getCourses, addCourses, updateCourses, deleteCourses };
