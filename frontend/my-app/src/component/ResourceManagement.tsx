import { useState } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";
import { useLocation } from "react-router";

interface Resource {
    id: number;
    fileName: string;
    size: number;
}

const resources: Resource[] = [

];

export default function ResourceManagement() {

    const [selectedResource, setSelectedResource] =
        useState<Resource | null>(null);

    const [file, setFile] = useState<File | null>(null);
    const [showUpload, setShowUpload] = useState(false);

    const location = useLocation();
    const userId = location.state?.userId;

    async function handleUpload() {
        if (!file) {
            alert("Please select a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);
        formData.append("userId", String(userId));

        try {
            const response = await fetch("http://localhost:8080/api/resources", {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                throw new Error(`Upload failed: ${response.status}`);
            }

            const result = await response.json();

            alert("File uploaded successfully!");

            setFile(null);
            setShowUpload(false);

        } catch (error) {
            console.error("Upload error:", error);
            alert("File upload failed");
        }
    }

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
                <button onClick={() => setShowUpload(true)}>
                    Upload new file
                </button>

                <button>Refresh</button>
            </div>

            {showUpload && (
                <div>
                    <input
                        type="file"
                        onChange={(event) => {
                            setFile(event.target.files?.[0] ?? null);
                        }}
                    />

                    {file && <p>Selected: {file.name}</p>}

                    <button onClick={handleUpload}>
                        Upload
                    </button>

                    <button onClick={() => {
                        setShowUpload(false);
                        setFile(null);
                    }}>
                        Cancel
                    </button>
                </div>
            )}

            <Dialog
                data={selectedResource}
                onClose={() => setSelectedResource(null)}
                title="Resource Details"
            />

        </div>
    );
}