const express = require('express');
const meetingRouter = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const proposeMeetingController= require('../controller/meetingController');

meetingRouter.post( "/proposemeeting",
    authMiddleware.isLoggedIn,
    proposeMeetingController.proposeMeeting);


    meetingRouter.get(
        '/invitations',
        authMiddleware.isLoggedIn,
        proposeMeetingController.getMeetingInvitations
      );

      meetingRouter.patch(
        '/accept/:id',
        authMiddleware.isLoggedIn,
        proposeMeetingController.acceptMeeting
      );
      
      meetingRouter.patch(
        '/reject/:id',
        authMiddleware.isLoggedIn,
        proposeMeetingController.rejectMeeting
      );


      meetingRouter.get(
        '/confirmed',
        authMiddleware.isLoggedIn,
        proposeMeetingController.getConfirmedMeetings
      );
      
    module.exports=meetingRouter;