import React, { useState } from "react";
import "./App.css";
import Login from "./Login.jsx";
import Createaccount from "./Createaccount.jsx";

export default function App() {
    const [currentPage, setCurrentPage] = useState("home");

    if (currentPage === "login") {
        return <Login onBack={() => setCurrentPage("home")} />;
    }

    if (currentPage === "createaccount") {
        return <Createaccount onBack={() => setCurrentPage("home")} />;
    }

    return (
        <div className="app-container">
            <div className="content-area">
                <h1>Welcome to PopX</h1>
                <p>The best way to connect with your favorite people.</p>
            </div>

            <div className="button-group">
                <button
                    className="btn btn-primary"
                    onClick={() => setCurrentPage("createaccount")}
                >
                    Create Account
                </button>
                <button
                    className="btn btn-secondary"
                    onClick={() => setCurrentPage("login")}
                >
                    Already Registered? Login
                </button>
            </div>
        </div>
    );
}