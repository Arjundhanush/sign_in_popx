import React from "react";
import { useState } from "react";
import Accountsettings from "./accountsettings.jsx";
export default function Createaccount() {
    const [currentPage, setCurrentPage] = useState("home");

    // 1. Add state variables for all inputs
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [company, setCompany] = useState("");
    const [agency, setAgency] = useState("");

    // Validate inputs locally before changing the page
    const handleCreateAccount = () => {
        if (!phone || !name || !email || !password || !company || !agency) {
            alert("Error: Please fill in all the details.");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            alert("Error: Please enter a correct email address.");
            return;
        }
        if (phone.length < 10) {
            alert("Error: Please enter a valid 10-digit phone number.");
            return;
        }
        // If everything is correct, navigate to account settings!
        setCurrentPage("accountsettings");
    };

    if (currentPage === "home") {
        return (
            <div className="final_app-container">
                <div className="finalcontent-area">
                    <h1>Create your POPX Account</h1>
                    <p>Enter your details to create an account</p>
                    <div className="Details">
                        {/* 2. Bind states to input fields using value and onChange */}
                        <input type="number" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
                        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                        <input type="text" placeholder="Company name" value={company} onChange={(e) => setCompany(e.target.value)} />
                        <p>Are you Agency?</p>
                        <label className="radio-label">
                            <label >
                                <input type="radio" name="Agency" value="yes" checked={agency === "yes"} onChange={(e) => setAgency(e.target.value)} />
                                Yes</label>
                            <label >
                                <input type="radio" name="Agency" value="no" checked={agency === "no"} onChange={(e) => setAgency(e.target.value)} />
                                No</label>
                        </label>
                        <button className="btn btn-primary" onClick={handleCreateAccount}>Create Account</button>
                    </div>
                </div>
            </div>
        );
    } else {
        // 3. Pass the state variables dynamically as props
        return <Accountsettings name={name} email={email} phone={phone} company={company} agency={agency} onBack={() => setCurrentPage("home")} />;
    }
}