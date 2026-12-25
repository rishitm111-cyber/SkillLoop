const cors = require("cors");
const express = require("express");
const session = require("express-session");

require('dotenv').config();
const mongoose=require('mongoose');

const app = express();

const userRouter=require('./routes/userRouter');
const authRouter=require('./routes/authRouter');
const skillRouter=require('./routes/skillRouter');
const dashboardRouter=require('./routes/dashboardRouter');
const connectionRouter = require("./routes/connectionRouter");
const meetingRouter = require('./routes/meetingRouter');

mongoose.connect(process.env.MONGO_URL,{
}).then(() => {

    console.log("MongoDB connected");

})

.catch((err) => {

    console.log("MongoDB connection error:", err);

});

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

app.use(session({
    secret:process.env.secret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        // Enable only for HTTPS
        httpOnly:true,
        // Prevent client-side access to cookies
        sameSite: 'strict'
        // Mitigate CSRF attacks
    }
}));


// app.get("/", (req, res) => {
//     res.send("Welcome to SkillLoop API");
// });

app.use(authRouter);
app.use(userRouter);
app.use(skillRouter);
app.use(dashboardRouter);
app.use(connectionRouter);
app.use( meetingRouter);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server listening on port: http://localhost:${port}`);
});


