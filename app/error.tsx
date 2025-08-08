"use client";

import { useEffect } from "react";

type ErrorProps = {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function Error({ error, reset,}: ErrorProps ) {
    useEffect(() => {
        console.error("Error:", error);
    }, [error]);

    return (
        <div style={{ textAlign: "center", padding: "50px" }}>
            <h1 style={{ fontSize: "2rem", marginBottom: "20px" }}>
                Something went wrong...
            </h1>
            <p style={{ marginBottom: "20px" }}>
                {error.message || "Невідома помилка"}
            </p>
            <button
                onClick={() => reset()}
                style={{
                    backgroundColor: "#0070f3",
                    color: "white",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Try again
            </button>
        </div>
    );
}
