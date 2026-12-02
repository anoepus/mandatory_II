import 'dotenv/config';
import express from 'express';
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

import cors from 'cors'; //cors åbner for alt, derfor restrikter vi ved at sætte variabler i json objekt
app.use(cors({
    origin: "http://localhost:5173", //kun localhost:5173 (svelte lokalt) kan tilgå vores API
    credentials: true
}));

import session from 'express-session';
app.use(session({
    secret: process.env.SESSION_KEY, //kun serveren kan validere clientens cookie (session ID)
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // sender cookie over http (true = kun over https)
        maxAge: 60000 // ms = 1 min 
    }
}));

/* ROUTERS */
import loginRouter from "./routers/login.js";
app.use(loginRouter);
import signupRouter from "./routers/signup.js";
app.use(signupRouter);

const port = process.env.PORT || 3000;
app.listen(port, (error) => {
    if (error) {
        console.log("Server failed to start", error);
    };
    console.log("Server running on port", port);
});
