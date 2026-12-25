const express = require('express');

const skillRouter = express.Router();
const skillController = require('../controller/skillController');
const authMiddleware = require('../middleware/authMiddleware');
const connectionRouter = require('./connectionRouter');

skillRouter.post('/add/skill', skillController.addSkill);
skillRouter.post(
    "/add/offered-skill",
    authMiddleware.isLoggedIn,
    skillController.addOfferedSkill
);

skillRouter.post(
    "/add/wanted-skill",
    authMiddleware.isLoggedIn,
    skillController.addWantedSkill
);

skillRouter.get("/skills", authMiddleware.isLoggedIn,
    skillController.getSkills
);


skillRouter.delete(
    "/remove/offered-skill",
    authMiddleware.isLoggedIn,
    skillController.removeOfferedSkill
);


skillRouter.delete(
    "/remove/wanted-skill",
    authMiddleware.isLoggedIn,
    skillController.removeWantedSkill
);

skillRouter.get(
    "/matches",
    authMiddleware.isLoggedIn,
    skillController.getMatches
);


module.exports = skillRouter;