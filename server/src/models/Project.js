import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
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

        requirements: {
            type: String,
            trim: true,
            default: "",
            maxlength: 10000,
        },
    },
    {
        timestamps: true,
    }
);

projectSchema.index({
    ownerId: 1,
    updatedAt: -1,
});

const Project = mongoose.model("Project", projectSchema);

export default Project;