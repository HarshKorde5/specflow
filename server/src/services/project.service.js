import Task from "../models/Task.js";

import { TASK_STATUS } from "../constants/task.constants.js";

export const getProjectStats = async (projectIds) => {
    const results = await Task.aggregate([
        {
            $match: {
                projectId: { $in: projectIds },
            },
        },
        {
            $group: {
                _id: "$projectId",

                totalTasks: { $sum: 1 },

                todoTasks: {
                    $sum: {
                        $cond: [
                            { $eq: ["$status", TASK_STATUS.TODO] },
                            1,
                            0,
                        ],
                    },
                },

                inProgressTasks: {
                    $sum: {
                        $cond: [
                            { $eq: ["$status", TASK_STATUS.INPROGRESS] },
                            1,
                            0,
                        ],
                    },
                },

                completedTasks: {
                    $sum: {
                        $cond: [
                            { $eq: ["$status", TASK_STATUS.COMPLETED] },
                            1,
                            0,
                        ],
                    },
                },
            },

        },
    ]);

    const statsMap = new Map();

    for (const item of results) {
        statsMap.set(item._id.toString(), {
            totalTasks: item.totalTasks,
            todoTasks: item.todoTasks,
            inProgressTasks: item.inProgressTasks,
            completedTasks: item.completedTasks,

            progress: Math.round(
                (item.completedTasks / item.totalTasks) * 100
            ),
        });
    }

    return statsMap;
};

export const emptyProjectStats = () => ({
    totalTasks: 0,
    todoTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0,
    progress: 0,
});