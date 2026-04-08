import React from "react";

export default function Accountsettings({ name, email, phone, company, agency, onBack }) {
    return (
        <div className="final_app-container">
            <div className="finalcontent-area" style={{ width: "100%" }}>
                <h1 style={{ marginBottom: "20px" }}>Account Settings</h1>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "20px", backgroundColor: "#fff", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
                    <p><strong>Name:</strong> {name || "Not provided"}</p>
                    <p><strong>Email:</strong> {email || "Not provided"}</p>
                    <p><strong>Phone:</strong> {phone || "Not provided"}</p>
                    <p><strong>Company:</strong> {company || "Not provided"}</p>
                    <p><strong>Agency:</strong> {agency || "Not provided"}</p>
                </div>

                {onBack && (
                    <button 
                        className="btn btn-secondary" 
                        onClick={onBack} 
                        style={{ marginTop: "30px", width: "100%" }}
                    >
                        Go Back
                    </button>
                )}
            </div>
        </div>
    );
}