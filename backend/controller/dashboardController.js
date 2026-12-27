
const User = require("../models/user");
const Connection = require("../models/connection");


exports.getDashboard = async (req, res, next) => {

    const userId = req.session.user.id;

    const user = await User.findById(userId).select("-password");

    const users = await User.find({
        _id: { $ne: userId },
        skillsOffered: { $in: user.skillsWanted }
    }).select("_id name bio skillsOffered skillsWanted");


    const matches = users.filter((candidate) => {

        return candidate.skillsWanted.some((wantedSkill) => {

            return user.skillsOffered.some((offeredSkill) => {

                return wantedSkill.toString() === offeredSkill.toString();

            });

        });

    });


    const pendingRequests = await Connection.find({
        receiver: userId,
        status: "Pending"
    }).populate("sender", "name bio");


    const connections = await Connection.find({
        $or: [
            { sender: userId },
            { receiver: userId }
        ],
        status: "Accepted"
    });


    return res.status(200).json({
        user,
        matches,
        pendingRequests,
        connections
    });
};
