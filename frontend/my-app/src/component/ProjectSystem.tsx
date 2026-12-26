import { useState } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";

interface Project {
    id: number;
    ProjectName: string;
}

const Project: Project[] = [
    { id: 1, ProjectName: "report.pdf"},
    { id: 2, ProjectName: "image.png"},
    { id: 3, ProjectName: "data.json"}
];

export default function ProjectSystem() {

    const [selectedProject, setSelectedProject] =
        useState<Project | null>(null);

    return (
        <div className="List-Frame">

            <h1>Project List</h1>

            <div className="item-list">
                {Project.map((project) => (
                    <div
                        key={project.id}
                        className="item-obj"
                        onClick={() => setSelectedProject(project)}
                    >
                        {project.ProjectName}
                    </div>
                ))}
            </div>

            <div className="button-toolbar">
                <button>Create new project</button>
                <button>Refresh</button>
            </div>

            <Dialog
                data={selectedProject}
                onClose={() => setSelectedProject(null)}
                title="Project Details"
            />

        </div>
    );
}