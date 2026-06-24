import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";
import Global from "./Component/Global";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Global>
    <App />
    </Global>
  </React.StrictMode>
);