const express = require("express");

const categoriesRouter = require("./course_categories.router");
const usersRouter = require("./users.router");
const tutorsRouter = require("./tutors.router");
const coursesRouter = require("./courses.router");
const courseModulesRouter = require("./course_modules.router");
const materialsRouter = require("./materials.router");
const pretestsRouter = require("./pretests.router");
const myCoursesRouter = require("./my_courses.router");
const ordersRouter = require("./orders.router");
const paymentsRouter = require("./payments.router");
const reviewsRouter = require("./reviews.router");

const router = express.Router();

router.use("/course", categoriesRouter);
router.use("/users", usersRouter);
router.use("/tutors", tutorsRouter);
router.use("/courses", coursesRouter);
router.use("/course-modules", courseModulesRouter);
router.use("/materials", materialsRouter);
router.use("/pretests", pretestsRouter);
router.use("/my-courses", myCoursesRouter);
router.use("/orders", ordersRouter);
router.use("/payments", paymentsRouter);
router.use("/reviews", reviewsRouter);

module.exports = router;
