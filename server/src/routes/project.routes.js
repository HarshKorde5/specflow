import express from "express";

import {
    createProject,
    getProjects,
    getProject,
    updateProject,
    deleteProject,
} from "../controllers/project.controller.js";

import {
    createProjectSchema,
    updateProjectSchema,
} from "../validators/project.validator.js";

import {
    authenticate,
} from "../middleware/auth.middleware.js";

import {
    authorizeProject,
} from "../middleware/project.middleware.js";

import {
    validate,
} from "../middleware/validate.middleware.js";

const router = express.Router();

// Protect every project endpoint
router.use(authenticate);

router.post(
    "/",
    validate(createProjectSchema),
    createProject
);

router.get("/", getProjects);

router.get(
    "/:id",
    authorizeProject,
    getProject
);

router.patch(
    "/:id",
    authorizeProject,
    validate(updateProjectSchema),
    updateProject
);

router.delete(
    "/:id",
    authorizeProject,
    deleteProject
);

export default router;