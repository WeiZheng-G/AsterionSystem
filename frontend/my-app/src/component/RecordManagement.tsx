import { useState } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";

interface records {
    id: number;
    RecordName: string;
}

const records: records[] = [
    { id: 1, RecordName: "report.pdf"},
    { id: 2, RecordName: "image.png"},
    { id: 3, RecordName: "data.json"}
];

export default function RecordManagement() {

    const [selectedRecord, setselectedRecord] =
        useState<records | null>(null);

    return (
        <div className="List-Frame">

            <h1>Records List</h1>

            <div className="item-list">
                {records.map((record) => (
                    <div
                        key={record.id}
                        className="item-obj"
                        onClick={() => setselectedRecord(record)}
                    >
                        {record.RecordName}
                    </div>
                ))}
            </div>

            <div className="button-toolbar">
                <button>New record</button>
                <button>Refresh</button>
            </div>

            <Dialog
                data={selectedRecord}
                onClose={() => setselectedRecord(null)}
                title="record Details"
            />

        </div>
    );
}