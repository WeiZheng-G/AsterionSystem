import { useEffect, useRef } from "react";

interface Props<T extends object> {
    data: T | null;
    onClose: () => void;
    title?: string;
}

export default function Dialog<T extends object>({
    data,
    onClose,
    title = "Details"
}: Props<T>) {

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (data) {
            dialog.showModal();
        } else {
            dialog.close();
        }
    }, [data]);

    return (
        <dialog
            ref={dialogRef}
            className="dialog"
            onClose={onClose}
        >
            <h2>{title}</h2>

            {data && Object.entries(data).map(([key, value]) => (
                <p key={key}>
                    <strong>{key}:</strong> {String(value)}
                </p>
            ))}

            <button onClick={() => dialogRef.current?.close()}>
                Close
            </button>
        </dialog>
    );
}