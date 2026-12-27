
const Connection = require("../models/connection");
const User = require("../models/user");
const mongoose = require("mongoose");


exports.sendConnectionRequest = async (req, res) => {

    const senderId = req.session.user.id;
    const receiverId = req.body.receiverId;

    const receiver = await User.findById(receiverId);

    if (!receiver) {
        return res.status(404).json({
            message: "Receiver not found"
        });
    }

    if (senderId.toString() === receiverId.toString()) {
        return res.status(400).json({
            message: "You cannot send a connection request to yourself"
        });
    }

    const alreadyConnected = await Connection.findOne({
        $or: [
            {
                sender: senderId,
                receiver: receiverId
            },
            {
                sender: receiverId,
                receiver: senderId
            }
        ],
        status: { $in: ["Pending", "Accepted"] }
    });

    if (alreadyConnected) {
        return res.status(400).json({
            message: "Connection request already exists"
        });
    }

    const connection = await Connection.create({
        sender: senderId,
        receiver: receiverId
    });

    return res.status(201).json({
        message: "Connection request sent successfully",
        connection
    });
};


exports.acceptConnectionRequest = async (req, res) => {

    const connectionID = req.body.connectionId;

    const connection = await Connection.findById(connectionID);

    if (!connection) {
        return res.status(404).json({
            message: "Connection not found"
        });
    }

    if (req.session.user.id.toString() !== connection.receiver.toString()) {
        return res.status(403).json({
            message: "Logged in user is not the receiver"
        });
    }

    if (connection.status !== "Pending") {
        return res.status(400).json({
            message: "Connection request is not pending"
        });
    }

    connection.status = "Accepted";

    await connection.save();

    return res.status(200).json({
        message: "Connection request accepted",
        connection
    });
};


exports.rejectConnectionRequest = async (req, res) => {

    const connectionID = req.body.connectionId;

    const connection = await Connection.findById(connectionID);

    if (!connection) {
        return res.status(404).json({
            message: "Connection not found"
        });
    }

    if (req.session.user.id.toString() !== connection.receiver.toString()) {
        return res.status(403).json({
            message: "Logged in user is not the receiver"
        });
    }

    if (connection.status !== "Pending") {
        return res.status(400).json({
            message: "Connection request is not pending"
        });
    }

    connection.status = "Rejected";

    await connection.save();

    return res.status(200).json({
        message: "Connection request rejected",
        connection
    });
};


exports.getMyConnections = async (req, res, next) => {

    const userId = req.session.user.id;

    const connection = await Connection.find({
        $or: [
            { sender: userId },
            { receiver: userId }
        ],
        status: "Accepted"
    })
        .populate("sender", "name bio")
        .populate("receiver", "name bio");

    return res.status(200).json({
        connection
    });
};


exports.getPendingRequests = async (req, res) => {

    try {
        const userId = req.session.user.id;

        const requests = await Connection.find({
            receiver: userId,
            status: "Pending"
        }).populate("sender", "name bio");

        return res.status(200).json({
            message: "Pending connection requests fetched successfully",
            requests
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error fetching pending requests",
            error: error.message
        });
    }
};


exports.getMySentRequests = async (req, res) => {

    try {
        const userId = req.session.user.id;

        const requests = await Connection.find({
            sender: userId,
            status: "Pending"
        });

        return res.status(200).json({
            requests
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error fetching sent requests",
            error: error.message
        });
    }
};


exports.updateMeetingLink = async (req, res) => {

    try {
        const { connectionId, meetingLink } = req.body;
        const userId = req.session.user.id;

        // 1. Validate connection ID
        if (!mongoose.isValidObjectId(connectionId)) {
            return res.status(400).json({
                message: "Invalid connection ID"
            });
        }

        // 2. Validate meeting link input
        if (typeof meetingLink !== "string") {
            return res.status(400).json({
                message: "Meeting link must be a string"
            });
        }

        const connection = await Connection.findById(connectionId);

        if (!connection) {
            return res.status(404).json({
                message: "Connection not found"
            });
        }

        // 3. Only accepted connections
        if (connection.status !== "Accepted") {
            return res.status(400).json({
                message: "Meeting link can only be added to accepted connections"
            });
        }

        // 4. Check whether logged-in user is a participant
        const isParticipant =
            connection.sender.toString() === userId.toString() ||
            connection.receiver.toString() === userId.toString();

        if (!isParticipant) {
            return res.status(403).json({
                message: "You are not part of this connection"
            });
        }

        // 5. Validate HTTPS URL (empty string removes the link)
        const link = meetingLink.trim();

        if (link !== "") {
            try {
                const parsedURL = new URL(link);

                if (parsedURL.protocol !== "https:") {
                    throw new Error("Invalid protocol");
                }
            } catch {
                return res.status(400).json({
                    message: "Please provide a valid HTTPS meeting link"
                });
            }
        }

        connection.meetingLink = link;

        await connection.save();

        return res.status(200).json({
            message: "Meeting link updated successfully",
            connection
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error updating meeting link",
            error: error.message
        });
    }
};
