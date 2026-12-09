import mongoose from "mongoose";

import Project from "../models/Project.js";
import AppError from "../utils/AppError.js";

export const authorizeProject = async (req, res, next) => { 
    try{
        const projectId = req.params.id;

        if(!mongoose.isObjectIdOrHexString(projectId)){
            throw new AppError("Invalid project ID", 400);
        }

        const project = await Project.findOne({
            _id: projectId,
            ownerId: req.user._id,
        });


        if(!project){
            throw new AppError("Project not found", 404);
        }

        req.project = project;

        next();
    }catch(error){
        next(error);
    }
};