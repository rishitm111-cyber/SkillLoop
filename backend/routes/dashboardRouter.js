const express = require("express");
const dashboardController = require("../controller/dashboardController");
const authMiddleware = require("../middleware/authMiddleware");

const dashboardRouter = express.Router();

dashboardRouter.get(
    "/dashboard",
    authMiddleware.isLoggedIn,
    dashboardController.getDashboard
);

module.exports = dashboardRouter;