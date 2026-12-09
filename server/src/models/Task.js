import mongoose from "mongoose";

import { TASK_STATUS, TASK_CATEGORY, TASK_PRIORITY } from "../constants/task.constants.js";


const taskSchema = new mongoose.Schema(
    {
        projectId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true,
            immutable: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 200,
        },

        description: {
            type: String,
            trim: true,
            default: "",
            maxlength: 3000,
        },

        status: {
            type: String,
            enum: Object.values(TASK_STATUS),
            default: TASK_STATUS.TODO,
        },

        priority: {
            type: String,
            enum: Object.values(TASK_PRIORITY),
            default: TASK_PRIORITY.MEDIUM,
        },

        category: {
            type: String,
            enum: Object.values(TASK_CATEGORY),
            default: TASK_CATEGORY.OTHER,
        },

        dependencies: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Task",
            },
        ],

        generatedByAI: {
            type: Boolean,
            default: false,
        },
    },

    {
        timestamps: true,
    }
);


taskSchema.index({
    projectId: 1,
    status: 1,
});


const Task = mongoose.model("Task", taskSchema);

export default Task;