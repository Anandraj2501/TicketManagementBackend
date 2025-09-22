import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import user from "./routes/user.routes.js";
import ticket from "./routes/ticket.routes.js";

// import cookieParser from "cookie-parser";
dotenv.config({
    path: "./.env"
})

const app = express();

app.use(
    cors({
        origin:process.env.CORS_ORIGIN,
        credentials: true
    })
);




// it does not need express.json();
app.use(express.json());

app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));


//Routes
app.use("/api/v1/user",user);
app.use("/api/v1/ticket",ticket);


export default app;
