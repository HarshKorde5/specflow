import { z } from "zod";

export const createProjectSchema = z.object({
    title: z.string().trim().min(3).max(200),
    requirements: z.string().trim().max(10000).optional().default(""),
}).strict();

export const updateProjectSchema = z.object({
    title: z.string().trim().min(3).max(150).optional(),

    requirements: z.string().trim().max(10000).optional(),
}).strict().refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "At least one field must be provided",
        }
);