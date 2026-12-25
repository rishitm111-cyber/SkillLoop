const Meeting=require('../models/meetingProposals');
const Connection = require('../models/connection');

exports. proposeMeeting = async (req, res) => {
    const { connectionId, date, time, link } = req.body;
    const meeting = new Meeting({
        connection: connectionId,
        proposer: req.session.user.id,
        date,
        time,
        meetingLink: link
      });

      await meeting.save();
      return res.status(201).json({
        message: 'Meeting invitation created',
        meeting
      });
  };


  exports.getMeetingInvitations = async (req, res) => {
    try {
      const userId = req.session.user.id;
  
      const connections = await Connection.find({
        status: 'Accepted',
        $or: [
          { sender: userId },
          { receiver: userId }
        ]
      });
  
const connectionIds = connections.map(c => c._id);

const invitations = await Meeting.find({
  connection: { $in: connectionIds },
  status: 'Pending',
  proposer: { $ne: userId }
}).populate('proposer', 'name');

return res.status(200).json({invitations});
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };



  exports.acceptMeeting = async (req, res) => {
    try {
      const { id } = req.params;
      const userId = req.session.user.id.toString();
  
      const meeting = await Meeting.findById(id);
  
      if (!meeting) {
        return res.status(404).json({
          message: 'Meeting not found'
        });
      }
  
      const connection = await Connection.findById(meeting.connection);
  
      if (!connection || connection.status !== 'Accepted') {
        return res.status(404).json({
          message: 'Accepted connection not found'
        });
      }
  
      const senderId = connection.sender.toString();
      const receiverId = connection.receiver.toString();
      const proposerId = meeting.proposer.toString();
  
      const invitedUserId =
        proposerId === senderId ? receiverId : senderId;
  
      if (userId !== invitedUserId) {
        return res.status(403).json({
          message: 'Only the invited user can accept'
        });
      }
  
      if (meeting.status !== 'Pending') {
        return res.status(400).json({
          message: 'Invitation is no longer pending'
        });
      }
  
      meeting.status = 'Accepted';
  
      await meeting.save();
  
      await Meeting.updateMany(
        {
          connection: meeting.connection,
          _id: { $ne: meeting._id },
          status: 'Pending'
        },
        {
          status: 'Cancelled'
        }
      );
  
      return res.status(200).json({
        message: 'Meeting accepted',
        meeting
      });
  
    } catch (error) {
      return res.status(500).json({
        message: error.message
      });
    }
  };



  exports.rejectMeeting = async (req, res) => {
    try {
      const { id } = req.params;
      const userId = req.session.user.id.toString();
  
      const meeting = await Meeting.findById(id);
  
      if (!meeting) {
        return res.status(404).json({
          message: 'Meeting not found'
        });
      }
  
      const connection = await Connection.findById(meeting.connection);
  
      if (!connection || connection.status !== 'Accepted') {
        return res.status(404).json({
          message: 'Connection not found'
        });
      }
  
      const senderId = connection.sender.toString();
      const receiverId = connection.receiver.toString();
      const proposerId = meeting.proposer.toString();
  
      const invitedUserId =
        proposerId === senderId ? receiverId : senderId;
  
      if (userId !== invitedUserId) {
        return res.status(403).json({
          message: 'Only the invited user can decline'
        });
      }
  
      if (meeting.status !== 'Pending') {
        return res.status(400).json({
          message: 'Invitation is no longer pending'
        });
      }
  
      meeting.status = 'Declined';
      await meeting.save();
  
      return res.status(200).json({
        message: 'Meeting declined',
        meeting
      });
  
    } catch (error) {
      return res.status(500).json({
        message: error.message
      });
    }
  };





  exports.getConfirmedMeetings = async (req, res) => {
    try {
      const userId = req.session.user.id;
  
      const connections = await Connection.find({
        status: 'Accepted',
        $or: [
          { sender: userId },
          { receiver: userId }
        ]
      });

  
const connectionIds = connections.map(c => c._id);

const meetings = await Meeting.find({
  connection: { $in: connectionIds },
  status: 'Accepted'
}).populate('proposer', 'name');


return res.status(200).json({meetings});
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  };
