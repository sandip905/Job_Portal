import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js"; 
import path from "path";


dotenv.config({});

const app = express();

// app.get("/home",(req,res)=>{
//     return res.status(200).json({
//         message:"I am coming from backend",
//         success:true
//     })
// })

const __dirname = path.resolve();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const corsOption ={
    origin:  [ 'https://job-portal-e586.onrender.com/', 
               'https://job-portal-e586.onrender.com/', 
               'https://job-portal-e586.onrender.com/'
         ],
    credentials:true
}
app.use(cors(corsOption));



const PORT = process.env.PORT || 8000;


// api's
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute); 
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);   


app.use(express.static(path.join(__dirname, "/frontend/dist")));
app.get("/{*path}", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend" , "dist" , "index.html"));

});

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running at port ${PORT}`);
        });
    })
    .catch(() => {
        process.exitCode = 1;
    });
