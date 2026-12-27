import { useState, useEffect } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";
import fetchItems from "../utility/itemFetcher";

interface Project {
    id: number;
    ProjectName: string;
}


export default function ProjectSystem() {

    const [selectedProject, setSelectedProject] =
        useState<Project | null>(null);


    const [Project, setProject] = useState<Project[]>([]);

    const location = useLocation();
    const userId = location.state?.userId;

    async function loadProject() {
        const result = await fetchItems<Project>(
            `http://localhost:8080/api/project?userId=${userId}`
        );

        if (result.success && result.data) {
            setProject(result.data);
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
                <button onClick={() => loadProject()}>Refresh</button>
            </div>

            <Dialog
                data={selectedProject}
                onClose={() => setSelectedProject(null)}
                title="Project Details"
            />

        </div>
    );
}