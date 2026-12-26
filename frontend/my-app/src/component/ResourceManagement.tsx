import { useState } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";

interface Resource {
    id: number;
    fileName: string;
    size: number;
    timestamp: string;
}

const resources: Resource[] = [
    { id: 1, fileName: "report.pdf", size: 1024, timestamp: "2026-12-26 14:30" },
    { id: 2, fileName: "image.png", size: 2048, timestamp: "2026-12-26 15:00" },
    { id: 3, fileName: "data.json", size: 512, timestamp: "2026-12-26 16:00" }
];

export default function ResourceManagement() {

    const [selectedResource, setSelectedResource] =
        useState<Resource | null>(null);

    return (
        <div className="List-Frame">

            <h1>Resources List</h1>

            <div className="item-list">
                {resources.map((resource) => (
                    <div
                        key={resource.id}
                        className="item-obj"
                        onClick={() => setSelectedResource(resource)}
                    >
                        {resource.fileName}
                    </div>
                ))}
            </div>

            <div className="button-toolbar">
                <button>Upload new file</button>
                <button>Refresh</button>
            </div>

            <Dialog
                data={selectedResource}
                onClose={() => setSelectedResource(null)}
                title="Resource Details"
            />

        </div>
    );
}