import { useState, useEffect } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";
import fetchItems from "../utility/itemFetcher";
import sendRequest from "../utility/HTTPhandler";
import { useLocation } from "react-router";

interface Project {
    id: number;
    projectname: string;
}

interface ProjectResponse {
    status: number;
}

export default function ProjectSystem() {

    const [selectedProject, setSelectedProject] =
        useState<Project | null>(null);

    const [projects, setProjects] = useState<Project[]>([]);

    const [projectName, setProjectName] = useState("");
    const [ShowInput, setShowInput] = useState(false);

    const location = useLocation();
    const userId = location.state?.userId;


    async function handleCreateProject(): Promise<void> {
        if (!projectName.trim()) {
            alert("Please enter a project name.");
            return;
        }
        const result = await sendRequest<ProjectResponse>({
            url: `http://localhost:8080/api/projects`,
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                id: userId,
                projectname: projectName
            }
        });

        if (result.success && result.data?.status > 0) {
            alert("Project created successfully!");
            setProjectName("");
            setShowInput(false);
        } else {
            alert("Failed to create project.");
        }
    }

    async function loadProject() {
        const result = await fetchItems<Project>(
            `http://localhost:8080/api/projects?userId=${userId}`
        );

        if (result.success && result.data) {
            setProjects(result.data);
        } else {
            console.error(result.error);
        }
    }

    useEffect(() => {
        loadProject();
    }, []);

    return (
        <div className="List-Frame">

            <h1>Project List</h1>

            <div className="item-list">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="item-obj"
                        onClick={() => setSelectedProject(project)}
                    >
                        {project.projectname}
                    </div>
                ))}
            </div>

            <div className="button-toolbar">
                <button onClick={() => setShowInput(true)}>
                    Create new project
                </button>

                <button onClick={() => loadProject()}>Refresh</button>

            </div>

            {ShowInput && (
                <div>
                    <h3>Create New Project</h3>

                    <input
                        type="text"
                        placeholder="Enter project name"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                    />

                    <button onClick={handleCreateProject}>
                        Create
                    </button>

                    <button onClick={() => {
                        setShowInput(false);
                        setProjectName("");
                    }}>
                        Cancel
                    </button>
                </div>
            )}

            <Dialog
                data={selectedProject}
                onClose={() => setSelectedProject(null)}
                title="Project Details"
            />

        </div>
    );
}