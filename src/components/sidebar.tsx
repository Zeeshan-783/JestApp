import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaList,
  FaSignInAlt,
  FaInfoCircle,
  FaEnvelope,
} from "react-icons/fa";

// Icons ko React.ElementType me cast karna
const BarsIcon = FaBars as React.ElementType;
const TimesIcon = FaTimes as React.ElementType;
const HomeIcon = FaHome as React.ElementType;
const ListIcon = FaList as React.ElementType;
const LoginIcon = FaSignInAlt as React.ElementType;
const InfoIcon = FaInfoCircle as React.ElementType;
const ContactIcon = FaEnvelope as React.ElementType;

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
}

export default function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);

  const navItems: NavItem[] = [
    { path: "/", label: "Home", icon: HomeIcon },
    { path: "/todos", label: "Todos", icon: ListIcon },
    { path: "/login", label: "Login", icon: LoginIcon },
    { path: "/about", label: "About", icon: InfoIcon },
    { path: "/contact", label: "Contact", icon: ContactIcon },
  ];

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div
        className={`bg-white shadow-md flex flex-col justify-between transition-all duration-300 ${
          isOpen ? "w-64" : "w-16"
        }`}
      >
        {/* Logo & Toggle */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center p-4">
            {isOpen && <div className="text-2xl font-bold text-blue-600">MyApp</div>}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 text-2xl"
              aria-label={isOpen ? "Close Sidebar" : "Open Sidebar"}
            >
              {isOpen ? <TimesIcon /> : <BarsIcon />}
            </button>
          </div>

          {/* Navigation Items  gf*/}
      <ul className="flex flex-col gap-2 px-2">
  {navItems.map((item) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;
    return (
      <li key={item.path}>
        <Link
          to={item.path}
          className={`flex items-center gap-3 p-2 rounded hover:bg-blue-100 transition ${
            isActive ? "bg-blue-200 font-semibold" : "text-gray-700"
          }`}
        >
          <Icon data-testid={`${item.label}-icon`} className="text-lg" />
          {isOpen && <span>{item.label}</span>}
        </Link>
      </li>
    );
  })}
</ul>
        </div>

        {/* Sign Up Button */}
        <div className="p-4">
          <Link to="/signup">
            <button
              className={`flex items-center gap-2 justify-center w-full py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition`}
            >
              <LoginIcon />
              {isOpen && <span>Sign Up</span>}
            </button>
          </Link>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6">{/* Routes render hote yahan */}</div>
    </div>
  );
}
