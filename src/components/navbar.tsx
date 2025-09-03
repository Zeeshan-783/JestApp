// src/components/Navbar.tsx
import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/todos", label: "Todos" },
    { path: "/login", label: "Login" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <div className="text-2xl font-bold text-blue-600">MyApp</div>

      <ul className="flex gap-6">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`hover:text-blue-600 transition ${
                location.pathname === item.path ? "text-blue-600 font-semibold" : "text-gray-700"
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

     <Link to="/signup">
  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
    Sign Up
  </button>
</Link>
    </nav>
  );
}
