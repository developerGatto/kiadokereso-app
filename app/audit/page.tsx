"use client";

import { useState } from "react";

export default function AuditPage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    async function submitForm() {
    const response = await fetch("/api/audit",{
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            message,
        }),
    });

    const data = await response.json();
    console.log("API válasz:", data);
    }

    return (
        <main style={{ padding: "40px", maxWidth: "600px" }}>
        <h1>Szakmai audit</h1>

        <p>
            Ha szeretnéd, hogy szakértői szemmel átnézzük a könyvedet,
            hagyd itt az elérhetőséged és pár mondatban írd le a helyzeted.
        </p>

        <div style={{ marginTop: "20px" }}>
            <label>
            Email cím<br />
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: "100%", padding: "8px", marginTop: "4px" }}
            />
            </label>
        </div>

        <div style={{ marginTop: "16px" }}>
            <label>
            Rövid leírás<br />
            <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                style={{ width: "100%", padding: "8px", marginTop: "4px" }}
            />
            </label>
        </div>

        <button
            onClick={submitForm}
            style={{
            marginTop: "20px",
            padding: "10px 16px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
            }}
        >
            Jelentkezem szakmai auditra
        </button>
        </main>
    );
    }
