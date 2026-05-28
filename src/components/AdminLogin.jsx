import React, { useState } from "react";
import { Lock, Eye, EyeOff, ShieldAlert, ArrowRight } from "lucide-react";

export default function AdminLogin({ 
  onLoginSuccess, 
  gateTitle = "Admin Gatekeeper", 
  gateSubtitle = "Enter administrative security key to access control console", 
  requiredPassword = "admin123" 
}) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (password === requiredPassword) {
      setError("");
      onLoginSuccess();
    } else {
      setError("Invalid security credentials. Access denied.");
      setIsShaking(true);
      // Reset shake animation after it completes (0.5s)
      setTimeout(() => {
        setIsShaking(false);
      }, 500);
    }
  };

  return (
    <div className="login-gate-container">
      <div className={`glass-card login-gate-card ${isShaking ? "shake-animation" : ""}`}>
        <div className="lock-glow"></div>
        
        <div className="login-gate-header">
          <div className="lock-icon-outer">
            <Lock size={32} />
          </div>
          <h2 className="login-title">
            {gateTitle.split(" ")[0]} <span className="brand-gradient-text">{gateTitle.split(" ").slice(1).join(" ")}</span>
          </h2>
          <p className="login-subtitle">
            {gateSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="form-group" style={{ margin: 0, textAlign: "left" }}>
            <label className="form-label" style={{ marginBottom: "0.5rem" }}>
              Security Password
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••••••"
                className="form-input"
                style={{ width: "100%", paddingRight: "3rem", fontFamily: showPassword ? "var(--font-sans)" : "monospace" }}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(""); // Clear error on keystroke
                }}
                autoFocus
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="login-error-msg">
              <ShieldAlert size={18} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginTop: "0.5rem", gap: "0.75rem" }}
          >
            Verify Credentials
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
