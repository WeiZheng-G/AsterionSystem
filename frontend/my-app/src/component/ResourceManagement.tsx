import { useState, useEffect } from "react";
import Dialog from "../utility/Dialog";
import fetchItems from "../utility/itemFetcher";
import "../App.css";
import { useLocation } from "react-router";

interface Resource {
    id: number;
    fileName: string;
    size: number;
}

export default function ResourceManagement() {

    const [selectedResource, setSelectedResource] =
        useState<Resource | null>(null);

    const [resources, setResources] = useState<Resource[]>([]);

    const [file, setFile] = useState<File | null>(null);
    const [showUpload, setShowUpload] = useState(false);

    const location = useLocation();
    const userId = location.state?.userId;


    async function loadResources() {
        const result = await fetchItems<Resource>(
            `http://localhost:8080/api/resources?userId=${userId}`
        );

        if (result.success && result.data) {
            setResources(result.data);
        } else {
            console.error(result.error);
        }
    }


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


    async function handleDownload(resource: Resource) {

        try {
            const response = await fetch(
                `http://localhost:8080/api/resources/${resource.id}/download?userId=${userId}`
            );

            if (!response.ok) {
                throw new Error(`Download failed: ${response.status}`);
            }

            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = resource.fileName;

            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(url);

        } catch (error) {
            console.error("Download error:", error);
            alert("File download failed");
        }
    }

    useEffect(() => {
        loadResources();
    }, []);

    return (
        <div className="List-Frame">

            <h1>Resources List</h1>

            <div className="item-list">
                {resources.map((resource) => (
                    <div
                        key={resource.id}
                        className="item-obj"
                    >
                        <span onClick={() => setSelectedResource(resource)}>
                            {resource.fileName}
                        </span>

                        <button onClick={() => handleDownload(resource)}>
                            Download
                        </button>
                    </div>
                ))}
            </div>

            <div className="button-toolbar">
                <button onClick={() => setShowUpload(true)}>
                    Upload new file
                </button>

                <button onClick={() => loadResources()}>Refresh</button>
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