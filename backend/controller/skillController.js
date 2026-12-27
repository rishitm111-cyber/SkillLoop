
const Connection = require("../models/connection");
const Skill = require("../models/skill");
const User = require("../models/user");

exports.addSkill = (req, res, next) => {
    const skill = req.body.name;
    const description = req.body.description;

    Skill.create({ name: skill, description: description })
        .then((skill) => {
            return res.status(201).json({
                message: "Skill added successfully",
                skill
            });
        })
        .catch((err) => {
            return res.status(422).json({
                message: "Error adding skill",
                error: err.message
            });
        });
};


exports.getSkills = (req, res, next) => {
    Skill.find()
        .then((skills) => {
            return res.status(200).json({
                skills
            });
        })
        .catch((err) => {
            return res.status(500).json({
                message: "Error fetching skills",
                error: err.message
            });
        });
};


exports.addOfferedSkill = (req, res, next) => {
    const userId = req.session.user.id;
    const skillId = req.body.skillId;

    Skill.findById(skillId).then((skill) => {
        if (!skill) {
            return res.status(404).json({
                message: "skill not found"
            });
        }

        User.findById(userId)
            .then((user) => {
                if (!user) {
                    return res.status(404).json({
                        message: "User not found"
                    });
                }

                const alreadyAdded = user.skillsOffered.some((id) => {
                    return id.toString() === skillId.toString();
                });

                if (alreadyAdded) {
                    return res.status(500).json({
                        message: "skill already added",
                    });
                }

                user.skillsOffered.push(skillId);

                user.save()
                    .then(() => {
                        return res.status(200).json({
                            message: "Offered skill added successfully",
                            user
                        });
                    })
                    .catch((err) => {
                        return res.status(500).json({
                            message: "Error saving user",
                            error: err.message
                        });
                    });
            })
            .catch((err) => {
                return res.status(500).json({
                    message: "Error finding user",
                    error: err.message
                });
            });
    }).catch((err) => {
        return res.status(500).json({
            message: "Error finding skill",
            error: err.message
        });
    });
};


exports.addWantedSkill = (req, res, next) => {
    const userId = req.session.user.id;
    const skillId = req.body.skillId;

    Skill.findById(skillId).then((skill) => {
        if (!skill) {
            return res.status(404).json({
                message: "skill not found"
            });
        }

        User.findById(userId)
            .then((user) => {
                if (!user) {
                    return res.status(404).json({
                        message: "User not found"
                    });
                }

                const alreadyAdded = user.skillsWanted.some((id) => {
                    return id.toString() === skillId.toString();
                });

                if (alreadyAdded) {
                    return res.status(500).json({
                        message: "skill already added",
                    });
                }

                user.skillsWanted.push(skillId);

                user.save()
                    .then(() => {
                        return res.status(200).json({
                            message: "Wanted skill added successfully",
                            user
                        });
                    })
                    .catch((err) => {
                        return res.status(500).json({
                            message: "Error saving user",
                            error: err.message
                        });
                    });
            })
            .catch((err) => {
                return res.status(500).json({
                    message: "Error finding user",
                    error: err.message
                });
            });
    }).catch((err) => {
        return res.status(500).json({
            message: "Error finding skill",
            error: err.message
        });
    });
};


exports.removeOfferedSkill = (req, res, next) => {
    const userId = req.session.user.id;
    const skillId = req.body.skillId;

    Skill.findById(skillId)
        .then((skill) => {
            if (!skill) {
                return res.status(404).json({
                    message: "Skill not found"
                });
            }

            User.findById(userId)
                .then((user) => {
                    if (!user) {
                        return res.status(404).json({
                            message: "User not found"
                        });
                    }

                    user.skillsOffered = user.skillsOffered.filter((id) => {
                        return id.toString() !== skillId.toString();
                    });

                    user.save()
                        .then(() => {
                            return res.status(200).json({
                                message: "Offered skill removed successfully",
                                user
                            });
                        })
                        .catch((err) => {
                            return res.status(500).json({
                                message: "Error saving user",
                                error: err.message
                            });
                        });
                })
                .catch((err) => {
                    return res.status(500).json({
                        message: "Error finding user",
                        error: err.message
                    });
                });
        })
        .catch((err) => {
            return res.status(500).json({
                message: "Error finding skill",
                error: err.message
            });
        });
};


exports.removeWantedSkill = (req, res, next) => {
    const userId = req.session.user.id;
    const skillId = req.body.skillId;

    Skill.findById(skillId)
        .then((skill) => {
            if (!skill) {
                return res.status(404).json({
                    message: "Skill not found"
                });
            }

            User.findById(userId)
                .then((user) => {
                    if (!user) {
                        return res.status(404).json({
                            message: "User not found"
                        });
                    }

                    user.skillsWanted = user.skillsWanted.filter((id) => {
                        return id.toString() !== skillId.toString();
                    });

                    user.save()
                        .then(() => {
                            return res.status(200).json({
                                message: "Wanted skill removed successfully",
                                user
                            });
                        })
                        .catch((err) => {
                            return res.status(500).json({
                                message: "Error saving user",
                                error: err.message
                            });
                        });
                })
                .catch((err) => {
                    return res.status(500).json({
                        message: "Error finding user",
                        error: err.message
                    });
                });
        })
        .catch((err) => {
            return res.status(500).json({
                message: "Error finding skill",
                error: err.message
            });
        });
};


exports.getMatches = (req, res, next) => {
    const userId = req.session.user.id;

    User.findById(userId)
        .then((user) => {

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            // Check whether user has added any skills
            if (
                user.skillsWanted.length === 0 &&
                user.skillsOffered.length === 0
            ) {
                return res.status(200).json({
                    matches: [],
                    message: "Add skills to discover potential matches"
                });
            }

            // Find candidates with learning or teaching possibilities
            return User.find({
                _id: { $ne: userId },
                $or: [
                    { skillsOffered: { $in: user.skillsWanted } },
                    { skillsWanted: { $in: user.skillsOffered } }
                ]
            })
            .select("_id name bio skillsOffered skillsWanted")
            .then(async (users) => {

                // Generate matches with matching skill IDs
                const matches = users.map((candidate) => {

                    // Skills candidate can teach me
                    const learningSkills = candidate.skillsOffered.filter(
                        (candidateSkill) => {
                            return user.skillsWanted.some((wantedSkill) => {
                                return candidateSkill.toString() ===
                                    wantedSkill.toString();
                            });
                        }
                    );

                    // Skills I can teach candidate
                    const teachingSkills = user.skillsOffered.filter(
                        (offeredSkill) => {
                            return candidate.skillsWanted.some((wantedSkill) => {
                                return offeredSkill.toString() ===
                                    wantedSkill.toString();
                            });
                        }
                    );

                    const isLearningMatch = learningSkills.length > 0;
                    const isTeachingMatch = teachingSkills.length > 0;

                    // Decide match type
                    let matchType;

                    if (isLearningMatch && isTeachingMatch) {
                        matchType = "Mutual Exchange";
                    }
                    else if (isLearningMatch) {
                        matchType = "Learning Match";
                    }
                    else {
                        matchType = "Teaching Match";
                    }

                    return {
                        ...candidate.toObject(),
                        matchType,
                        learningSkills,
                        teachingSkills
                    };
                });

                // Collect all unique matching skill IDs
                const skillIds = [
                    ...new Set(
                        matches.flatMap((match) => [
                            ...match.learningSkills,
                            ...match.teachingSkills
                        ]).map((id) => id.toString())
                    )
                ];

                // Fetch skill names from Skill collection
                const skillDetails = await Skill.find({
                    _id: { $in: skillIds }
                }).select("_id name");

                // Create ID-to-name mapping
                const skillMap = {};

                skillDetails.forEach((skill) => {
                    skillMap[skill._id.toString()] = skill.name;
                });

                // Replace skill IDs with skill names
                const finalMatches = matches.map((match) => ({
                    ...match,
                    learningSkills: match.learningSkills.map(
                        (id) => skillMap[id.toString()] || id.toString()
                    ),
                    teachingSkills: match.teachingSkills.map(
                        (id) => skillMap[id.toString()] || id.toString()
                    )
                }));

                return res.status(200).json({
                    matches: finalMatches
                });
            });
        })
        .catch((error) => {
            console.log(error);

            return res.status(500).json({
                message: "Something went wrong while finding matches"
            });
        });
};


exports.getPendingRequests = async (req, res) => {

    const userId = req.session.user.id;

    const requests = await Connection.find({
        receiver: userId,
        status: "Pending"
    });

    return res.status(200).json({
        requests
    });
};
