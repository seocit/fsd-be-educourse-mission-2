const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");
const slugify = require("slugify");

const makeSlug = (name) => slugify(name, { lower: true, strict: true });

const isValidId = (id) => Number.isInteger(Number(id));

const getCategories = async (req, res) => {
	try {
		const categories = await sequelize.query(
			"SELECT * FROM Course_categories",
			{
				type: QueryTypes.SELECT,
			},
		);

		res.status(200).json({
			message: "GET categories berhasil dilakukan",
			data: categories,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "GET categories gagal dilakukan" });
	}
};

const addCategories = async (req, res) => {
	const { category_name } = req.body;

	if (!category_name) {
		return res.status(400).json({ message: "category_name wajib diisi" });
	}

	try {
		const [id] = await sequelize.query(
			"INSERT INTO course_categories (category_name, slug, created_at, updated_at) VALUES (:category_name, :slug, NOW(), NOW())",
			{ replacements: { category_name, slug: makeSlug(category_name) } },
		);

		const [category] = await sequelize.query(
			"SELECT * FROM course_categories WHERE id = :id",
			{ replacements: { id }, type: QueryTypes.SELECT },
		);

		res.status(201).json({
			message: "POST berhasil dilakukan",
			data: category,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "slug sudah dipakai" });
		}
		console.error(error);
		res.status(500).json({ message: "POST gagal dilakukan" });
	}
};

const updateCategories = async (req, res) => {
	const { idCategory } = req.params;
	const { category_name } = req.body;

	if (!isValidId(idCategory)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	if (!category_name) {
		return res.status(400).json({ message: "category_name wajib diisi" });
	}

	try {
		const [existing] = await sequelize.query(
			"SELECT id FROM course_categories WHERE id = :id",
			{ replacements: { id: idCategory }, type: QueryTypes.SELECT },
		);

		if (!existing) {
			return res.status(404).json({ message: "kategori tidak ditemukan" });
		}

		await sequelize.query(
			"UPDATE course_categories SET category_name = :category_name, slug = :slug, updatedAt = NOW() WHERE id = :id",
			{
				replacements: {
					category_name,
					slug: makeSlug(category_name),
					id: idCategory,
				},
			},
		);

		const [category] = await sequelize.query(
			"SELECT * FROM course_categories WHERE id = :id",
			{ replacements: { id: idCategory }, type: QueryTypes.SELECT },
		);

		res.status(200).json({
			message: "UPDATE berhasil dilakukan",
			data: category,
		});
	} catch (error) {
		if (error.name === "SequelizeUniqueConstraintError") {
			return res.status(409).json({ message: "slug sudah dipakai" });
		}
		console.error(error);
		res.status(500).json({ message: "UPDATE gagal dilakukan" });
	}
};

const deleteCategories = async (req, res) => {
	const { idCategory } = req.params;

	if (!isValidId(idCategory)) {
		return res.status(400).json({ message: "id tidak valid" });
	}

	try {
		const [result] = await sequelize.query(
			"DELETE FROM course_categories WHERE id = :id",
			{ replacements: { id: idCategory } },
		);

		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "kategori tidak ditemukan" });
		}

		res.status(200).json({ message: "DELETE berhasil dilakukan" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "DELETE gagal dilakukan" });
	}
};

module.exports = {
	getCategories,
	addCategories,
	updateCategories,
	deleteCategories,
};
