const mongoose=require("mongoose");

const meetingSchema=mongoose.Schema({
    date: {
        type: String,
        required: true
      },
      time: {
        type: String,
        required: true
      },
      meetingLink: {
        type: String,
        required: true
      },
      status: {
        type: String,
        enum: ['Pending', 'Accepted', 'Declined', 'Cancelled'],
        default: 'Pending'
      },
      connection: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'connection',
        required: true
      },
      proposer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      }
});

const Meeting=mongoose.model('meeting', meetingSchema);

module.exports=Meeting;