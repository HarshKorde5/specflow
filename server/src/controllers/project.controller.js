import Project from "../models/Project.js";
import Task from "../models/Task.js";

import {
    getProjectStats,
    emptyProjectStats,
} from "../services/project.service.js";


const formatProject = (project, stats) => ({
    id: project._id,
    title: project.title,
    requirements: project.requirements,
    ownerId: project.ownerId,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
    ...stats,

});


//POST /api/projects
export const createProject = async (req, res, next) => {
    try {
        const { title, requirements } = req.body;

        const project = await Project.create({
            ownerId: req.user._id,
            title,
            requirements,
        });


        res.status(201).json({
            success: true,
            message: "Project created successfully.",
            data: formatProject(
                project,
                emptyProjectStats(),
            ),
        });
    } catch (error) {
        next(error);
    }
};


//GET /api/projects
export const getProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({
            ownerId: req.user._id,
        }).sort({ updatedAt: -1 }).lean();

        const projectIds = projects.map(
            (project) => project._id
        );

        const statsMap = await getProjectStats(projectIds);

        const data = projects.map((project) => formatProject(
            project,
            statsMap.get(project._id.toString()) || emptyProjectStats(),
        ));


        res.status(200).json({
            success: true,
            count: data.length,
            data,
        });
    } catch (error) {
        next(error);
    }
};


//GET /api/projects/:id

export const getProject = async (req, res, next) => {
    try {
        const project = req.project;

        const statsMap = await getProjectStats([project._id]);

        res.status(200).json({
            success: true,
            data: formatProject(
                project,
                statsMap.get(project._id.toString()) || emptyProjectStats()
            ),
        });
    } catch (error) {
        next(error);
    }
};

//PATCH /api/projects/:id
export const updateProject = async (req, res, next) => {
    try {
        const project = req.project;
        Object.assign(project, req.body);
        await project.save();

        const statsMap = await getProjectStats([project._id]);

        res.status(200).json({
            success: true,
            message: "Project updated successfully.",
            data: formatProject(
                project,
                statsMap.get(project._id.toString()) || emptyProjectStats(),
            ),
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/projects/:id
export const deleteProject = async (req, res, next) => {
    try {
        const project = req.project;

        const result = await Task.deleteMany({
            projectId: project._id,
        });

        await project.deleteOne();

        res.status(200).json({
            success: true,
            message: "Project deleted successfully",
            data: {
                deletedTasks: result.deletedCount,
            },
        });
    } catch (error) {
        next(error);
    }
};