import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./components/home";
import TodoList from "./components/todoList";
import LoginForm from "./components/loginForm";
import Signup from "./components/signup";
import Contact from "./components/contact";

// Sidebar
import Sidebar from "./components/sidebar";

function App() {
  const handleLogin = (user: { email: string; password: string }) => {
    alert(`Welcome, ${user.email}!`);
  };

  return (
    <Router>
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/todos" element={<TodoList />} />
            <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/about" element={<h2 className="p-6">About Page</h2>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="/forgot-password" element={<h2 className="p-6">Reset your password</h2>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
