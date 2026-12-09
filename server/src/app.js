import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";
import projectRoutes from "./routes/project.routes.js";

const app = express();

app.use(
    cors(
        {
            origin: process.env.CLIENT_URL || "http://localhost:5173",
        }
    )
);

app.use(express.json({limit: "100kb"}));

//Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success:true,
        message: "SpecFlow API is running",
    });
});


//Application routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);

app.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:"Route not found",
    });
});

app.use(errorHandler);

export default app;