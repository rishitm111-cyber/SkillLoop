const express = require("express");
const connectionController = require("../controller/connectionController");
const authMiddleware = require("../middleware/authMiddleware");

const connectionRouter = express.Router();

// Send a connection request
connectionRouter.post(
    "/send/connection-request",
    authMiddleware.isLoggedIn,
    connectionController.sendConnectionRequest
);

// Get incoming pending requests
connectionRouter.get(
    "/connection/requests",
    authMiddleware.isLoggedIn,
    connectionController.getPendingRequests
);

// Accept a connection request
connectionRouter.post(
    "/connection/accept",
    authMiddleware.isLoggedIn,
    connectionController.acceptConnectionRequest
);

// Reject a connection request
connectionRouter.post(
    "/connection/reject",
    authMiddleware.isLoggedIn,
    connectionController.rejectConnectionRequest
);

// Get accepted connections
connectionRouter.get(
    "/connections",
    authMiddleware.isLoggedIn,
    connectionController.getMyConnections
);

// Get requests sent by the logged-in user
connectionRouter.get(
    "/connection/sent-requests",
    authMiddleware.isLoggedIn,
    connectionController.getMySentRequests
);


connectionRouter.put(
    "/connection/meeting-link",
    authMiddleware.isLoggedIn,
    connectionController.updateMeetingLink
);

module.exports = connectionRouter;