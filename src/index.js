import ReactDOM from "react-dom/client";
import List from "./components/List.js";
import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";

function App() {
    return (
        <div>
            <div className="container">
                <nav className='navbar sticky-top navbar-light bg-dark'>
                    <h1 className='navbar-brand text-light'>
                        Naruto characters</h1>
                </nav>
                <List />
            </div>

        </div>


    );
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>

)