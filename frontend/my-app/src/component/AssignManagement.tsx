import { useState, useEffect } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";
import fetchItems from "../utility/itemFetcher";
import sendRequest from "../utility/HTTPhandler";
import { useLocation } from "react-router";


interface Assignment {
    id: number;
    assignmentname: string;
}

interface AssignmentResponse {
    status: number;
}

export default function AssignManagement() {

    const [selectedAssignment, setSelectedAssignment] =
        useState<Assignment | null>(null);

    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [assignmentName, setAssignmentName] = useState("");
    const [ShowInput, setShowInput] = useState(false);

    const location = useLocation();
    const userId = location.state?.userId;


    async function handleCreateAssignment(): Promise<void> {
        if (!assignmentName.trim()) {
            alert("Please enter a Assignment name.");
            return;
        }

        const result = await sendRequest<AssignmentResponse>({
            url: `http://localhost:8080/api/assignments`,
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                id: userId,
                assignmentname: assignmentName
            }
        });

        if (result.success && result.data?.status > 0) {
            alert("Assignment created successfully!");
            setAssignmentName("");
            setShowInput(false);
        } else {
            alert("Failed to create Assignment.");
        }
    }


    async function loadAssignment() {
        const result = await fetchItems<Assignment>(
            `http://localhost:8080/api/assignments?userId=${userId}`
        );

        if (result.success && result.data) {
            setAssignments(result.data);
        } else {
            console.error(result.error);
        }
    }

    useEffect(() => {
        loadAssignment();
    }, []);

    return (
        <div className="List-Frame">

            <h1>Assignment List</h1>

            <div className="item-list">
                {assignments.map((Assignment) => (
                    <div
                        key={Assignment.id}
                        className="item-obj"
                        onClick={() => setSelectedAssignment(Assignment)}
                    >
                        {Assignment.assignmentname}
                    </div>
                ))}
            </div>

            <div className="button-toolbar">
                <button onClick={() => setShowInput(true)}>
                    Create new Assignment
                </button>

                <button onClick={() => loadAssignment()}>Refresh</button>

            </div>

            {ShowInput && (
                <div>
                    <h3>Create New Assignment</h3>

                    <input
                        type="text"
                        placeholder="Enter Assignment name"
                        value={assignmentName}
                        onChange={(e) => setAssignmentName(e.target.value)}
                    />

                    <button onClick={handleCreateAssignment}>
                        Create
                    </button>

                    <button onClick={() => {
                        setShowInput(false);
                        setAssignmentName("");
                    }}>
                        Cancel
                    </button>
                </div>
            )}

            <Dialog
                data={selectedAssignment}
                onClose={() => setSelectedAssignment(null)}
                title="Assignment Details"
            />

        </div>
    );
}