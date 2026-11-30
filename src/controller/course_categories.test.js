const test = require("node:test");
const assert = require("node:assert/strict");
const { sequelize } = require("../models");
const {
	addCategories,
	updateCategories,
	deleteCategories,
} = require("./course_categories");

const mockRes = () => {
	const res = { statusCode: 200, body: undefined };
	res.status = (code) => {
		res.statusCode = code;
		return res;
	};
	res.json = (body) => {
		res.body = body;
		return res;
	};
	return res;
};

test("POST tanpa name -> 400", async () => {
	const res = mockRes();
	await addCategories({ body: {} }, res);
	assert.equal(res.statusCode, 400);
});

test("PUT id tidak ada -> 404", async (t) => {
	t.mock.method(sequelize, "query", async () => []);
	const res = mockRes();
	await updateCategories(
		{ params: { idCategory: "999999" }, body: { name: "baru" } },
		res,
	);
	assert.equal(res.statusCode, 404);
});

test("DELETE id tidak ada -> 404", async (t) => {
	t.mock.method(sequelize, "query", async () => [{ affectedRows: 0 }]);
	const res = mockRes();
	await deleteCategories({ params: { idCategory: "999999" } }, res);
	assert.equal(res.statusCode, 404);
});
