import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Chat from "./Components/Chat";
import Settings from "./Components/Settings";

const App = () => {
  return (
    <>
      <div className="app">
        <Sidebar />

        <div className="user">
          <Navbar />
          <Routes>
            <Route path="/" element={<div className="main">
              <Home />
            </div>} />
            <Route path="/chat/:query" element={<Chat />} />
            <Route path="/login" element={<Login />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </>
  );
};

export default App;
