require("dotenv").config();

const express = require("express");
const app = express();
const { sequelize } = require("./models/index");
const routes = require("./routes")
const port = process.env.SERVER_PORT;

app.use(express.json());

app.get("/", (req, res) => {
	res.send("hallo hallo");
});
app.use("/api", routes);

app.use((err, req, res, next) => {
	if (err.type === "entity.parse.failed") {
		return res.status(400).json({ message: "Body request bukan JSON valid" });
	}
	console.error(err);
	res.status(500).json({ message: "Terjadi kesalahan pada server" });
});

const start = async () => {
	await sequelize.authenticate();

	console.log("Database connected");

	app.listen(port, () => {
		console.log(`Server running on http://localhost:${port}`);
	});
};

start().catch(console.error);
