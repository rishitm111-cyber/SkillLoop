const cors = require("cors");
const express = require("express");
const session = require("express-session");

require('dotenv').config();
const mongoose=require('mongoose');

const app = express();
app.set('trust proxy', 1);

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

const allowedOrigins = [
    "http://localhost:5173",
    "https://skill-loop-4i7f555jp-skill-loop3.vercel.app",
    "https://skill-loop-liard.vercel.app",
    "https://skill-loop-lv3hrxxou-skill-loop3.vercel.app"
];

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());


app.use(session({
    secret:process.env.secret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: true,
        // Enable only for HTTPS
        httpOnly:true,
        // Prevent client-side access to cookies
        sameSite: 'none'
        // Mitigate CSRF attacks
    }
}));

app.get("/", (req, res) => {
    res.send("SkillLoop Backend is Running!");
});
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


