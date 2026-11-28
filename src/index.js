require("dotenv").config();

const express = require("express");
const app = express();
const { sequelize } = require("./models/index");
const port = process.env.SERVER_PORT;

app.get("/", (req, res) => {
	res.send("Hello World!");
});

const start = async () => {
	await sequelize.authenticate();

	console.log("Database connected");

	app.listen(port, () => {
		console.log(`Server running on http://localhost:${port}`);
	});
};

start().catch(console.error);
