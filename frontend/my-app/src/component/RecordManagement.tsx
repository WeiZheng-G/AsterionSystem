import { useState, useEffect } from "react";
import Dialog from "../utility/Dialog";
import "../App.css";
import fetchItems from "../utility/itemFetcher";
import sendRequest from "../utility/HTTPhandler";
import { useLocation } from "react-router";

interface Records {
    id: number;
    recordname: string;
}

interface RecordsResponse {
    statu: number;
}

export default function RecordManagement() {

    const [selectedRecord, setselectedRecord] =
        useState<Records | null>(null);

    const [records, setRecords] = useState<Records[]>([]);
    const [recordName, setRecordName] = useState("");
    const [ShowInput, setShowInput] = useState(false);

    const location = useLocation();
    const userId = location.state?.userId;

   async function handleCreateRecord(): Promise<void> {
        if (!recordName.trim()) {
            alert("Please enter a Record name.");
            return;
        }

        const result = await sendRequest<RecordsResponse>({
            url: `http://localhost:8080/api/records`,
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                id: userId,
                recordname: recordName
            }
        });

        if (result.success && result.data?.status > 0) {
            alert("Record created successfully!");
            setRecordName("");
            setShowInput(false);
        } else {
            alert("Failed to create Record.");
        }
    }


    async function loadRecord() {
        const result = await fetchItems<Records>(
            `http://localhost:8080/api/records?userId=${userId}`
        );

        if (result.success && result.data) {
            setRecords(result.data);
        } else {
            console.error(result.error);
        }
    }

    useEffect(() => {
        loadRecord();
    }, []);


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
                        {record.recordname}
                    </div>
                ))}
            </div>

           <div className="button-toolbar">
                <button onClick={() => setShowInput(true)}>
                    Create new Record
                </button>

                <button onClick={() => loadRecord()}>Refresh</button>

            </div>

            {ShowInput && (
                <div>
                    <h3>Create New Record</h3>

                    <input
                        type="text"
                        placeholder="Enter Record name"
                        value={recordName}
                        onChange={(e) => setRecordName(e.target.value)}
                    />

                    <button onClick={handleCreateRecord}>
                        Create
                    </button>

                    <button onClick={() => {
                        setShowInput(false);
                        setRecordName("");
                    }}>
                        Cancel
                    </button>
                </div>
            )}

            <Dialog
                data={selectedRecord}
                onClose={() => setselectedRecord(null)}
                title="record Details"
            />

        </div>
    );
}