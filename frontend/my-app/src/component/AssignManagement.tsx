import { useState } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";

interface Assignment {
    id: number;
    AssignmentName: string;
}

const Assignment: Assignment[] = [
    { id: 1, AssignmentName: "report.pdf" },
    { id: 2, AssignmentName: "image.png" },
    { id: 3, AssignmentName: "data.json" }
];

export default function AssignManagement() {

    const [selectedAssignment, setSelectedAssignment] =
        useState<Assignment | null>(null);

    return (
        <div className="List-Frame">

            <h1>Assignment List</h1>

            <div className="item-list">
                {Assignment.map((Assignment) => (
                    <div
                        key={Assignment.id}
                        className="item-obj"
                        onClick={() => setSelectedAssignment(Assignment)}
                    >
                        {Assignment.AssignmentName}
                    </div>
                ))}
            </div>

            <div className="button-toolbar">
                <button>New assign</button>
                <button>Refresh</button>
            </div>

            <Dialog
                data={selectedAssignment}
                onClose={() => setSelectedAssignment(null)}
                title="Assignment Details"
            />

        </div>
    );
}