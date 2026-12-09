import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import { connectDB } from "../src/config/db.js";

import User from "../src/models/User.js";
import Project from "../src/models/Project.js";
import Task from "../src/models/Task.js";

let user;
let project;

try{
    await connectDB();

    await Promise.all([
        User.init(),
        Project.init(),
        Task.init(),
    ]);

    user = await User.create({
        name: "Test User",
        email: `test-${Date.now()}@example.com`,
        passwordHash: await bcrypt.hash(
            "TestPassword123",
            12,
        ),
    });

    project = await Project.create({
        ownerId: user._id,
        title: "Test Project",
        requirements: "Build a library system",
    });

    const task = await Task.create({
        projectId: project._id,
        title: "Design database schema",
        category: "DATABASE",
        priority: "HIGH",
    });

    console.log("User created : ", user._id);
    console.log("Project created : ", project._id);
    console.log("Task created : ", task._id);


    const tasks = await Task.find({projectId: project._id});

    console.log("Project tasks: ", tasks.length);
    console.log("All model tests passed.");

}catch(error){
    console.log(error);
    process.exitCode = 1;
}finally{
    try{
        if(project){
            await Task.deleteMany({
                projectId: project._id,
            });

            await Project.deleteOne({
                _id: project._id,
            });
        }

        if(user){
            await User.deleteOne({
                _id: user._id,
            });
        }
    }finally{
        await mongoose.disconnect();
    }
}
