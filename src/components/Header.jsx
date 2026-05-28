import React from "react";
import { Cpu, User, LayoutDashboard, Sliders, AlertCircle, Lock } from "lucide-react";

export default function Header({ currentView, setCurrentView, tickets, isAdminAuthenticated, onLogout }) {
  const activeTicketsCount = tickets.filter(t => t.status !== "Resolved").length;

  return (
    <header className="glass-card header-bar">
      <div className="header-logo">
        <div className="logo-icon">
          <Cpu className="text-white" size={22} />
        </div>
        <div className="logo-text">
          Campu<span className="brand-gradient-text">Solve</span>
        </div>
      </div>

      <nav className="nav-tabs">
        <button
          className={`nav-tab-btn ${currentView === "student" ? "active" : ""}`}
          onClick={() => setCurrentView("student")}
        >
          <User size={16} />
          Student Portal
        </button>
        <button
          className={`nav-tab-btn ${currentView === "admin" ? "active" : ""}`}
          onClick={() => setCurrentView("admin")}
        >
          <LayoutDashboard size={16} />
          Admin Dashboard
          {activeTicketsCount > 0 && (
            <span 
              className="badge badge-high" 
              style={{ padding: '0.1rem 0.4rem', fontSize: '0.65rem', animation: 'none', marginLeft: '0.25rem' }}
            >
              {activeTicketsCount}
            </span>
          )}
        </button>
        <button
          className={`nav-tab-btn ${currentView === "rules" ? "active" : ""}`}
          onClick={() => setCurrentView("rules")}
        >
          <Sliders size={16} />
          Automation Rules
        </button>
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
        {isAdminAuthenticated && (
          <button 
            className="btn btn-secondary" 
            style={{ 
              padding: "0.35rem 0.75rem", 
              fontSize: "0.8rem", 
              display: "flex", 
              alignItems: "center", 
              gap: "0.35rem",
              borderColor: "rgba(239, 68, 68, 0.3)",
              background: "rgba(239, 68, 68, 0.05)",
              color: "#f87171",
              cursor: "pointer"
            }}
            onClick={onLogout}
            title="Lock administrative console and log out"
          >
            <Lock size={12} />
            Lock Console
          </button>
        )}
        <span className="badge badge-medium" style={{ gap: '0.25rem' }}>
          <AlertCircle size={12} />
          Live Campus Network
        </span>
      </div>
    </header>
  );
}
