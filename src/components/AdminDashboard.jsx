import React, { useState } from "react";
import { generateSmartReply } from "../utils/automationEngine";
import { 
  ClipboardList, AlertTriangle, Activity, Clock, CheckCircle, Search, 
  Filter, Sparkles, Send, UserCheck, ShieldAlert, BookOpen, MapPin, 
  User, Check, Eye, AlertCircle
} from "lucide-react";

export default function AdminDashboard({ tickets, onUpdateTicketStatus, onAddNote, onAssignResolver }) {
  // Filters State
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTicketId, setSelectedTicketId] = useState(null);

  // Administrative staff lists for routing assignment
  const STAFF_POOL = {
    "Plumbing": ["Ramesh Kumar (Senior Plumber)", "Vijay Pratap (Plumbing Support)"],
    "IT & Internet": ["David Miller (System Admin)", "Karan Shah (WiFi technician)"],
    "Electrical": ["Sarah Jenkins (Electrical Safety Officer)", "Amit Rao (Grid Maintenance)"],
    "Security & Safety": ["Chief Warden (Security operations)", "Officer Brandon (Patrol Captain)"],
    "Food & Mess": ["Dr. Alok Sen (Mess Warden)", "Ritu Gupta (Food Inspector)"],
    "Infrastructure & Lift": ["General Supervisor (Civil Div)", "Elevator Safety Unit"],
    "Noise & Discipline": ["Hostel Warden (Block A/B)", "Associate Dean of Discipline", "Campus Security Duty Officer"],
    "Academics": ["Prof. Sharma (Dean Academics)", "Dr. Iyer (Controller of Exams)", "Registrar Office Staff"],
    "Sports": ["Coach Sandeep (Athletics Director)", "Sanjay Kumar (Gym & Fitness Instructor)", "Ravi Shastri (Sports Equipment Manager)"],
    "Clubs": ["Dr. Mehta (Student Clubs Coordinator)", "Ananya Rao (Cultural Activities Advisor)", "Kiran Patel (Student Council Treasurer)"],
    "Hygiene": ["Sunita Sharma (Hygiene Supervisor)", "Rajesh Patel (Sanitation Lead)", "Anjali Gupta (Hostel Housekeeping)"],
    "Go to Admin Office": ["Dean of Administration", "Registrar Office Staff", "Chief Admin Officer"],
    "General Works": ["Campus Dispatcher", "Civil Works Team"]
  };

  // Metrics calculations
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.status === "Open").length;
  const inProgressTickets = tickets.filter(t => t.status === "In Progress").length;
  const resolvedTickets = tickets.filter(t => t.status === "Resolved").length;
  
  // SLA breach status calculation
  const slaWarningTickets = tickets.filter(ticket => {
    if (ticket.status === "Resolved") return false;
    const createdDate = new Date(ticket.createdAt);
    const elapsedHours = (Date.now() - createdDate.getTime()) / (1000 * 60 * 60);
    return (ticket.slaHours - elapsedHours) < 4; // SLA violated or less than 4 hours left
  }).length;

  // Filtered tickets
  const filteredTickets = tickets.filter(ticket => {
    const matchesStatus = statusFilter === "All" || ticket.status === statusFilter;
    const matchesCategory = categoryFilter === "All" || ticket.category === categoryFilter;
    const matchesSearch = ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ticket.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ticket.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ticket.id.includes(searchQuery);
    return matchesStatus && matchesCategory && matchesSearch;
  });

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  // Heuristic color helpers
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

  const getStatusClass = (status) => {
    switch (status) {
      case "Open": return "status-open";
      case "In Progress": return "status-inprogress";
      case "Resolved": return "status-resolved";
      default: return "status-open";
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

  // Dispatch details handler
  const [internalNote, setInternalNote] = useState("");
  
  // AI generated smart reply preview state
  const [showAiReplyBox, setShowAiReplyBox] = useState(false);
  const [aiDraftText, setAiDraftText] = useState("");

  const handleOpenAiDraft = () => {
    if (!selectedTicket) return;
    const draft = generateSmartReply(selectedTicket);
    setAiDraftText(draft);
    setShowAiReplyBox(true);
  };

  const handleSendAiReply = () => {
    onAddNote(selectedTicket.id, `Staff AI Notification Sent: ${aiDraftText}`);
    // Auto-update status to In Progress if it was Open
    if (selectedTicket.status === "Open") {
      onUpdateTicketStatus(selectedTicket.id, "In Progress", "Automated AI smart reply sent. Status escalated to In Progress.");
    }
    setShowAiReplyBox(false);
    setAiDraftText("");
  };

  const handleStatusChange = (newStatus) => {
    let auditNote = `Staff changed ticket status to ${newStatus}.`;
    if (newStatus === "Resolved") {
      auditNote = "Staff marked complaint as Resolved. Satisfactory closure audit submitted.";
    }
    onUpdateTicketStatus(selectedTicket.id, newStatus, auditNote);
  };

  const handleResolverChange = (e) => {
    const resolver = e.target.value;
    if (!resolver) return;
    onAssignResolver(selectedTicket.id, resolver);
  };

  const handlePostInternalNote = (e) => {
    e.preventDefault();
    if (!internalNote.trim()) return;
    onAddNote(selectedTicket.id, `Staff Internal Note: ${internalNote}`);
    setInternalNote("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* 1. Analytics Widget Panel */}
      <div className="analytics-grid">
        <div className="glass-card stat-card">
          <div className="stat-icon-wrapper" style={{ background: "rgba(99, 102, 241, 0.15)", color: "var(--color-indigo)" }}>
            <ClipboardList size={22} />
          </div>
          <div className="stat-details">
            <span className="stat-value">{totalTickets}</span>
            <span className="stat-title">Active Complaints</span>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon-wrapper" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--color-amber)" }}>
            <AlertTriangle size={22} />
          </div>
          <div className="stat-details">
            <span className="stat-value">{openTickets}</span>
            <span className="stat-title">Unresolved / Open</span>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon-wrapper" style={{ background: "rgba(6, 182, 212, 0.15)", color: "var(--color-cyan)" }}>
            <Activity size={22} />
          </div>
          <div className="stat-details">
            <span className="stat-value">{inProgressTickets}</span>
            <span className="stat-title">In Progress</span>
          </div>
        </div>

        <div className="glass-card stat-card" style={{ border: slaWarningTickets > 0 ? '1px solid rgba(239, 68, 68, 0.3)' : '' }}>
          <div className="stat-icon-wrapper" style={{ 
            background: slaWarningTickets > 0 ? "rgba(239, 68, 68, 0.2)" : "rgba(255, 255, 255, 0.05)", 
            color: slaWarningTickets > 0 ? "var(--color-crimson)" : "var(--text-muted)"
          }}>
            <Clock size={22} style={{ animation: slaWarningTickets > 0 ? 'pulse-red 1.5s infinite' : 'none', borderRadius: '50%' }} />
          </div>
          <div className="stat-details">
            <span className="stat-value" style={{ color: slaWarningTickets > 0 ? 'var(--color-crimson)' : 'var(--text-primary)' }}>{slaWarningTickets}</span>
            <span className="stat-title">SLA Breach Warnings</span>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon-wrapper" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--color-emerald)" }}>
            <CheckCircle size={22} />
          </div>
          <div className="stat-details">
            <span className="stat-value">{resolvedTickets}</span>
            <span className="stat-title">Resolved Tickets</span>
          </div>
        </div>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="glass-card" style={{ padding: "1.25rem", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
        <div style={{ flex: 1, minWidth: "260px", position: "relative" }}>
          <input
            type="text"
            placeholder="Search tickets by ID, title, student name, or location..."
            className="form-input"
            style={{ width: "100%", paddingLeft: "2.5rem" }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search size={16} className="text-muted" style={{ position: "absolute", left: "12px", top: "13px" }} />
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Filter size={14} className="text-secondary" />
            <select 
              className="form-select" 
              style={{ padding: "0.5rem 1.5rem 0.5rem 0.75rem", fontSize: "0.85rem" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <select 
            className="form-select" 
            style={{ padding: "0.5rem 1.5rem 0.5rem 0.75rem", fontSize: "0.85rem" }}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Plumbing">Plumbing</option>
            <option value="IT & Internet">IT & Internet</option>
            <option value="Electrical">Electrical</option>
            <option value="Security & Safety">Security & Safety</option>
            <option value="Food & Mess">Food & Mess</option>
            <option value="Infrastructure & Lift">Infrastructure & Lift</option>
            <option value="Noise & Discipline">Noise & Discipline</option>
            <option value="Academics">Academics</option>
            <option value="Sports">Sports</option>
            <option value="Clubs">Clubs</option>
            <option value="Hygiene">Hygiene</option>
            <option value="Go to Admin Office">Go to Admin Office</option>
          </select>
        </div>
      </div>

      {/* 3. Ticket List Board / Table */}
      <div className="glass-card" style={{ padding: "1.5rem" }}>
        <div className="section-header">
          <h2 style={{ fontSize: "1.25rem" }}>Live Dispatch Operations Console</h2>
          <span className="badge badge-medium">{filteredTickets.length} Match</span>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Student</th>
                <th>Subject & Category</th>
                <th>Location</th>
                <th>Urgency</th>
                <th>SLA Countdown</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                    No campus complaints found matching active filters.
                  </td>
                </tr>
              ) : (
                filteredTickets.map((ticket) => {
                  const createdDate = new Date(ticket.createdAt);
                  const elapsedHours = (Date.now() - createdDate.getTime()) / (1000 * 60 * 60);
                  const remainingHours = ticket.slaHours - elapsedHours;
                  const isBreached = remainingHours < 0 && ticket.status !== "Resolved";

                  return (
                    <tr key={ticket.id} style={{ borderLeft: ticket.urgency === "Emergency" && ticket.status !== "Resolved" ? '3px solid var(--color-crimson)' : 'none' }}>
                      <td style={{ fontWeight: "700" }}>{ticket.id}</td>
                      <td>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                          <span style={{ fontWeight: "500", color: "var(--text-primary)" }}>{ticket.studentName}</span>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{ticket.studentEmail}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                          <span style={{ fontWeight: "600", fontSize: "0.9rem", color: "var(--text-primary)" }}>{ticket.title}</span>
                          <div>
                            <span className={`category-badge ${getCategoryClass(ticket.category)}`}>
                              {ticket.category}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.85rem" }}>
                          <MapPin size={12} className="text-muted" />
                          {ticket.location}
                        </span>
                      </td>
                      <td>
                        <span className={getUrgencyBadge(ticket.urgency)} style={{ fontSize: "0.65rem", padding: "0.15rem 0.4rem" }}>
                          {ticket.urgency}
                        </span>
                      </td>
                      <td>
                        {ticket.status !== "Resolved" ? (
                          isBreached ? (
                            <span className="badge sla-breached" style={{ fontSize: "0.65rem", padding: "0.15rem 0.4rem" }}>
                              BREACHED!
                            </span>
                          ) : (
                            <span className="sla-badge" style={{ color: remainingHours < 4 ? "var(--color-crimson)" : "var(--text-secondary)", fontSize: "0.85rem", fontWeight: "600" }}>
                              {Math.max(0, Math.round(remainingHours))} hrs remaining
                            </span>
                          )
                        ) : (
                          <span style={{ color: "var(--color-emerald)", fontSize: "0.85rem" }}>
                            Resolved
                          </span>
                        )}
                      </td>
                      <td>
                        <button 
                          className="btn btn-secondary" 
                          style={{ padding: "0.35rem 0.75rem", fontSize: "0.8rem", gap: "0.25rem" }}
                          onClick={() => setSelectedTicketId(ticket.id)}
                        >
                          <Eye size={12} />
                          Manage
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. ADMIN DETAIL drawer & OPERATIONS modal */}
      {selectedTicket && (
        <div className="modal-overlay" onClick={() => setSelectedTicketId(null)}>
          <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "800px" }}>
            <button className="modal-close-btn" onClick={() => setSelectedTicketId(null)}>
              <AlertCircle size={24} style={{ transform: "rotate(45deg)" }} />
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
              <span className={`status-badge ${getStatusClass(selectedTicket.status)}`}>
                {selectedTicket.status}
              </span>
              <span className={`category-badge ${getCategoryClass(selectedTicket.category)}`}>
                {selectedTicket.category}
              </span>
              <span className={getUrgencyBadge(selectedTicket.urgency)}>
                {selectedTicket.urgency}
              </span>
            </div>

            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem", borderBottom: "1px solid var(--card-border)", paddingBottom: "0.75rem" }}>
              Control Panel: #{selectedTicket.id}
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", fontSize: "0.9rem" }}>
              {/* Left Column: Info & Action Logs */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <span className="form-label" style={{ display: "block" }}>Student Contact</span>
                  <div style={{ fontWeight: "600", fontSize: "0.95rem" }}>{selectedTicket.studentName} ({selectedTicket.studentEmail})</div>
                </div>
                <div>
                  <span className="form-label" style={{ display: "block" }}>Complaint Title</span>
                  <div style={{ fontWeight: "600", color: "var(--text-primary)" }}>{selectedTicket.title}</div>
                </div>
                <div>
                  <span className="form-label" style={{ display: "block" }}>Details Description</span>
                  <div style={{ background: "rgba(0,0,0,0.25)", padding: "1rem", borderRadius: "8px", color: "var(--text-secondary)", lineHeight: "1.5", fontSize: "0.85rem", maxHeight: "160px", overflowY: "auto" }}>
                    {selectedTicket.description}
                  </div>
                </div>

                <div>
                  <span className="form-label" style={{ display: "block", marginBottom: "0.5rem" }}>Automated Logs & History</span>
                  <div style={{ background: "rgba(8,10,16,0.3)", padding: "0.75rem", borderRadius: "8px", maxHeight: "180px", overflowY: "auto" }}>
                    <div className="timeline-container" style={{ marginSquare: "0", paddingLeft: "1.25rem", gap: "0.75rem" }}>
                      {selectedTicket.timeline.map((step, idx) => (
                        <div key={idx} className="timeline-step" style={{ fontSize: "0.8rem" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "600", color: "#818cf8" }}>
                            <span>{step.status}</span>
                            <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                              {new Date(step.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <div style={{ color: "var(--text-primary)", fontSize: "0.75rem" }}>{step.note}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Workflow Automation & Actions */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* A. Status Toggle Controls */}
                <div className="action-box" style={{ margin: "0" }}>
                  <div className="action-title">
                    <Activity size={14} className="text-indigo-400" />
                    Status Transition Control
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                    <button 
                      className={`btn btn-secondary ${selectedTicket.status === "Open" ? "active" : ""}`}
                      style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", flex: 1 }}
                      onClick={() => handleStatusChange("Open")}
                      disabled={selectedTicket.status === "Resolved"}
                    >
                      Open
                    </button>
                    <button 
                      className={`btn btn-secondary ${selectedTicket.status === "In Progress" ? "active" : ""}`}
                      style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", flex: 1 }}
                      onClick={() => handleStatusChange("In Progress")}
                      disabled={selectedTicket.status === "Resolved"}
                    >
                      In Progress
                    </button>
                    <button 
                      className="btn btn-primary"
                      style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", flex: 1, background: "var(--grad-success)" }}
                      onClick={() => handleStatusChange("Resolved")}
                    >
                      Resolve ✓
                    </button>
                  </div>
                </div>

                {/* B. Resolver Assignment */}
                <div className="action-box" style={{ margin: "0" }}>
                  <div className="action-title">
                    <UserCheck size={14} className="text-indigo-400" />
                    Assign Technician / Officer
                  </div>
                  <select 
                    className="form-select" 
                    style={{ width: "100%", fontSize: "0.85rem", marginTop: "0.25rem" }}
                    value={selectedTicket.assignedTo || ""}
                    onChange={handleResolverChange}
                  >
                    <option value="">-- Select Campus Personnel --</option>
                    {(STAFF_POOL[selectedTicket.category] || STAFF_POOL["General Works"]).map((staff, idx) => (
                      <option key={idx} value={staff}>{staff}</option>
                    ))}
                  </select>
                </div>

                {/* C. Dispatch Email/Reply Notification (Automation feature) */}
                <div className="action-box" style={{ margin: "0" }}>
                  <div className="action-title" style={{ justifyContent: "space-between", width: "100%" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <Sparkles size={14} className="text-purple-400" />
                      AI Smart Response Router
                    </div>
                    <button 
                      className="btn btn-primary" 
                      style={{ padding: "0.25rem 0.5rem", fontSize: "0.7rem", height: "auto" }}
                      onClick={handleOpenAiDraft}
                    >
                      Generate Draft
                    </button>
                  </div>

                  {showAiReplyBox ? (
                    <div className="smart-draft-container" style={{ margin: "0", border: "none", paddingTop: "0.5rem" }}>
                      <textarea
                        className="draft-box"
                        style={{ width: "100%", fontSize: "0.75rem", border: "1px dashed #8b5cf6" }}
                        value={aiDraftText}
                        onChange={(e) => setAiDraftText(e.target.value)}
                      ></textarea>
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "0.25rem" }}>
                        <button 
                          className="btn btn-secondary" 
                          style={{ padding: "0.25rem 0.5rem", fontSize: "0.7rem" }}
                          onClick={() => setShowAiReplyBox(false)}
                        >
                          Cancel
                        </button>
                        <button 
                          className="btn btn-primary" 
                          style={{ padding: "0.25rem 0.5rem", fontSize: "0.7rem" }}
                          onClick={handleSendAiReply}
                        >
                          <Send size={10} />
                          Send & Escalated
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontStyle: "italic", marginTop: "0.25rem" }}>
                      AI can auto-draft an update response email for this student based on matching category heuristics.
                    </p>
                  )}
                </div>

                {/* D. Internal dispatch notes */}
                <form onSubmit={handlePostInternalNote} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <label className="form-label" style={{ fontSize: "0.75rem" }}>Add Internal dispatcher Note</label>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <input 
                      type="text" 
                      placeholder="e.g. Parts ordered / Dispatched unit..." 
                      className="form-input" 
                      style={{ flex: 1, padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}
                      value={internalNote}
                      onChange={(e) => setInternalNote(e.target.value)}
                    />
                    <button type="submit" className="btn btn-secondary" style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}>
                      Log Note
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
