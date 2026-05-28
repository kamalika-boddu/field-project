import React, { useState, useEffect } from "react";
import { AUTOMATION_RULES, runClassifier } from "../utils/automationEngine";
import { Sliders, Cpu, Sparkles, AlertTriangle, ShieldCheck, Clock, Settings, MessageSquarePlus } from "lucide-react";

export default function AutomationPanel() {
  const [testText, setTestText] = useState("");
  const [testResult, setTestResult] = useState(null);

  useEffect(() => {
    if (testText.trim().length > 3) {
      const res = runClassifier(testText, "");
      setTestResult(res);
    } else {
      setTestResult(null);
    }
  }, [testText]);

  // Helper for Category CSS
  const getCategoryClass = (cat) => {
    switch (cat) {
      case "Plumbing": return "cat-plumbing";
      case "IT & Internet": return "cat-it";
      case "Electrical": return "cat-electrical";
      case "Security & Safety": return "cat-security";
      case "Food & Mess": return "cat-food";
      case "Infrastructure & Lift": return "cat-infra";
      case "Noise & Discipline": return "cat-noise";
      case "Academics": return "cat-academics";
      case "Sports": return "cat-sports";
      case "Clubs": return "cat-clubs";
      case "Hygiene": return "cat-hygiene";
      case "Go to Admin Office": return "cat-general";
      default: return "cat-general";
    }
  };

  const getUrgencyBadge = (urg) => {
    switch (urg) {
      case "Emergency": return "badge badge-emergency";
      case "High": return "badge badge-high";
      case "Medium": return "badge badge-medium";
      case "Low": return "badge badge-low";
      default: return "badge badge-medium";
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* 1. Header description */}
      <div className="glass-card" style={{ padding: "1.5rem 2rem", background: "linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%)" }}>
        <h2 style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "1.5rem", marginBottom: "0.5rem" }}>
          <Sliders size={24} className="text-purple-400" />
          Automation & Heuristic Routing Engine
        </h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.5" }}>
          CampuSolve uses automated NLP keywords and urgency heuristics to instantly dispatch complaints. 
          When a student registers an issue, it is automatically routed to the right team, SLA timelines are activated, and dynamic responses are formulated in milliseconds.
        </p>
      </div>

      {/* 2. Interactive AI sandbox playground */}
      <div className="two-col-layout">
        {/* Sandbox Tester Input */}
        <div className="glass-card" style={{ padding: "2rem" }}>
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "1.15rem", marginBottom: "1rem" }}>
            <Cpu size={18} className="text-purple-400" />
            AI Router Simulation Sandbox
          </h3>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1.25rem" }}>
            Type a sample campus complaint below to test the active classification logic and see how the automation engine processes inputs in real time.
          </p>

          <div className="form-group" style={{ marginBottom: "1rem" }}>
            <label className="form-label" style={{ fontSize: "0.75rem" }}>Test Complaint Text</label>
            <textarea
              className="form-textarea"
              placeholder="e.g. The water pipes in central hostel block are burst and leaking down the hallway..."
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              style={{ minHeight: "100px", border: "1px dashed rgba(139, 92, 246, 0.4)" }}
            ></textarea>
          </div>

          {testText.trim().length <= 3 && (
            <div style={{ padding: "1.5rem 1rem", border: "1px dashed var(--card-border)", borderRadius: "8px", textAlign: "center", color: "var(--text-muted)", fontSize: "0.85rem" }}>
              Waiting for you to type a sample complaint...
            </div>
          )}

          {testResult && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="ai-copilot-container" style={{ margin: "0" }}>
                <div className="ai-header" style={{ color: "var(--color-cyan)" }}>
                  <Sparkles size={16} />
                  <span>Real-Time Sandbox Analysis</span>
                </div>

                <div className="ai-grid" style={{ gap: "0.5rem" }}>
                  <div className="ai-stat-box">
                    <div className="ai-stat-label">Category Predicted</div>
                    <div className="ai-stat-val">
                      <span className={`category-badge ${getCategoryClass(testResult.category)}`}>
                        {testResult.category}
                      </span>
                    </div>
                  </div>
                  <div className="ai-stat-box">
                    <div className="ai-stat-label">Urgency Score</div>
                    <div className="ai-stat-val">
                      <span className={getUrgencyBadge(testResult.urgency)} style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem" }}>
                        {testResult.urgency}
                      </span>
                    </div>
                  </div>
                  <div className="ai-stat-box" style={{ gridColumn: "span 2" }}>
                    <div className="ai-stat-label">Assigned Dispatcher</div>
                    <div className="ai-stat-val" style={{ fontSize: "0.8rem", color: "#818cf8" }}>
                      {testResult.department}
                    </div>
                  </div>
                  <div className="ai-stat-box" style={{ gridColumn: "span 2" }}>
                    <div className="ai-stat-label">SLA Time Limits</div>
                    <div className="ai-stat-val" style={{ color: "#fbbf24" }}>
                      {testResult.slaHours} Hours
                    </div>
                  </div>
                </div>

                {testResult.matchedKeywords.length > 0 && (
                  <div style={{ marginTop: "0.75rem", fontSize: "0.75rem" }}>
                    <strong>Matched Keywords: </strong>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginTop: "0.25rem" }}>
                      {testResult.matchedKeywords.map((w, i) => (
                        <span key={i} className="keyword-pill" style={{ background: "rgba(6, 182, 212, 0.15)", color: "#22d3ee", borderColor: "rgba(6, 182, 212, 0.3)" }}>
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sandbox Flowchart / Logic Walkthrough */}
        <div className="glass-card" style={{ padding: "2rem" }}>
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "1.15rem", marginBottom: "1rem" }}>
            <Settings size={18} className="text-purple-400" />
            Decision Logic Flowchart
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", fontSize: "0.85rem" }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "start" }}>
              <div style={{ background: "rgba(255,255,255,0.05)", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justify: "center", fontWeight: "600", fontSize: "0.8rem", flexShrink: 0, textAlign: "center", padding: "0.25rem" }}>
                1
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Natural Language Parsing (NLP)</strong>
                <p style={{ color: "var(--text-secondary)", marginTop: "0.15rem" }}>
                  The engine scans the text body, strips common punctuation, and extracts root words.
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", alignItems: "start" }}>
              <div style={{ background: testResult?.urgency === "Emergency" ? "rgba(239, 68, 68, 0.2)" : "rgba(255,255,255,0.05)", color: testResult?.urgency === "Emergency" ? "var(--color-crimson)" : "inherit", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justify: "center", fontWeight: "600", fontSize: "0.8rem", flexShrink: 0, textAlign: "center", padding: "0.25rem" }}>
                2
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Urgency Keyword Matching</strong>
                <p style={{ color: "var(--text-secondary)", marginTop: "0.15rem" }}>
                  Looks for dangerous indicators like <em>"spark"</em>, <em>"hazard"</em>, or <em>"flood"</em> to set SLA priority levels.
                  {testResult && (
                    <span style={{ display: "block", color: "var(--color-emerald)", fontSize: "0.75rem", marginTop: "0.15rem" }}>
                      ✓ Urgency evaluated as: <strong>{testResult.urgency}</strong>
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", alignItems: "start" }}>
              <div style={{ background: "rgba(255,255,255,0.05)", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justify: "center", fontWeight: "600", fontSize: "0.8rem", flexShrink: 0, textAlign: "center", padding: "0.25rem" }}>
                3
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Keyword Weight Evaluation</strong>
                <p style={{ color: "var(--text-secondary)", marginTop: "0.15rem" }}>
                  Scores the text across active routing channels. Keywords matched in the title are weighted 3x compared to descriptions.
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", alignItems: "start" }}>
              <div style={{ background: testResult ? "rgba(99, 102, 241, 0.2)" : "rgba(255,255,255,0.05)", color: testResult ? "var(--color-indigo)" : "inherit", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justify: "center", fontWeight: "600", fontSize: "0.8rem", flexShrink: 0, textAlign: "center", padding: "0.25rem" }}>
                4
              </div>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>SLA Timer & Department Dispatch</strong>
                <p style={{ color: "var(--text-secondary)", marginTop: "0.15rem" }}>
                  Locks down the target department, applies SLA timers, and triggers automated email confirmation notifications.
                  {testResult && (
                    <span style={{ display: "block", color: "var(--color-cyan)", fontSize: "0.75rem", marginTop: "0.15rem" }}>
                      ✓ Dispatched to: <strong>{testResult.department}</strong> with SLA of <strong>{testResult.slaHours}h</strong>
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Rules Engine Schema View */}
      <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "1.25rem", margin: "0.5rem 0" }}>
        <Sliders size={20} className="text-purple-400" />
        Configured Rules Matrix
      </h3>

      <div className="rules-grid">
        {AUTOMATION_RULES.map((rule, idx) => (
          <div key={idx} className="glass-card rule-card">
            <div className="rule-header">
              <span className={`category-badge ${getCategoryClass(rule.category)}`} style={{ fontSize: "0.85rem", padding: "0.3rem 0.6rem" }}>
                {rule.category}
              </span>
              <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "0.2rem" }}>
                <Clock size={12} />
                Default: {rule.defaultUrgency}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.82rem" }}>
              <div>
                <strong style={{ color: "var(--text-primary)" }}>Target Department:</strong>
                <div style={{ color: "var(--text-secondary)", marginTop: "0.1rem" }}>{rule.department}</div>
              </div>

              <div style={{ marginTop: "0.25rem" }}>
                <strong style={{ color: "var(--text-primary)" }}>SLA Matrix:</strong>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
                  <span className="badge badge-low" style={{ fontSize: "0.6rem", padding: "1px 5px" }}>Low: {rule.slaMap.Low}h</span>
                  <span className="badge badge-medium" style={{ fontSize: "0.6rem", padding: "1px 5px" }}>Med: {rule.slaMap.Medium}h</span>
                  <span className="badge badge-high" style={{ fontSize: "0.6rem", padding: "1px 5px" }}>High: {rule.slaMap.High}h</span>
                  <span className="badge badge-emergency" style={{ fontSize: "0.6rem", padding: "1px 5px" }}>Emg: {rule.slaMap.Emergency}h</span>
                </div>
              </div>

              <div style={{ marginTop: "0.5rem" }}>
                <strong style={{ color: "var(--text-primary)", display: "block", marginBottom: "0.25rem" }}>Trigger Keywords ({rule.keywords.length}):</strong>
                <div className="rule-keywords">
                  {rule.keywords.map((word, i) => (
                    <span key={i} className="keyword-pill">
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
