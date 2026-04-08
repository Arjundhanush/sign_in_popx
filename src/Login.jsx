import React from "react";

export default function Login({ onBack }) {
    return (
        <div className="final_app-container">
            <div className="finalcontent-area" style={{ width: "100%", maxWidth: "400px" }}>
                <h1 style={{ marginBottom: "10px" }}>Signin to your PopX account</h1>
                <p style={{ marginBottom: "20px", color: "#666" }}>Enter your credentials to continue</p>
                <div className="Details">
                    <input type="email" placeholder="Email" />
                    <input type="password" placeholder="Password" />

                    <button
                        className="btn btn-primary"
                        onClick={() => alert("Login functionality coming soon!")}
                        style={{ marginTop: "20px" }}
                    >
                        Login
                    </button>

                    {onBack && (
                        <button
                            className="btn btn-secondary"
                            onClick={onBack}
                        >
                            Back
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}