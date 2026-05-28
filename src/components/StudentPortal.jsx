import React, { useState, useEffect } from "react";
import { runClassifier } from "../utils/automationEngine";
import { PlusCircle, ClipboardList, Shield, MapPin, AlertCircle, FileText, CheckCircle, Clock, Sparkles, Send, Phone, HeartPulse } from "lucide-react";

export default function StudentPortal({ tickets, onAddTicket, onAddNote, setSelectedTicketId, selectedTicketId }) {
  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  
  // Real-time AI prediction state
  const [aiResult, setAiResult] = useState(null);

  // Run classifier as user types
  useEffect(() => {
    if (title.trim().length > 3 || description.trim().length > 5) {
      const result = runClassifier(title, description);
      setAiResult(result);
    } else {
      setAiResult(null);
    }
  }, [title, description]);

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !location.trim()) {
      alert("Please fill in all required fields!");
      return;
    }

    // Determine final category, department, urgency, and SLA
    // Use AI suggestion or fallback
    const finalClassification = aiResult || runClassifier(title, description);

    const newTicket = {
      title,
      description,
      location,
      category: finalClassification.category,
      department: finalClassification.department,
      urgency: finalClassification.urgency,
      slaHours: finalClassification.slaHours,
      studentName: "Kamalika Boddu",
      studentEmail: "kamalika.boddu@campus.edu",
    };

    onAddTicket(newTicket);

    // Reset Form
    setTitle("");
    setDescription("");
    setLocation("");
    setAiResult(null);
  };

  // Find currently selected ticket
  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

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

  // Helper for Status CSS
  const getStatusClass = (status) => {
    switch (status) {
      case "Open": return "status-open";
      case "In Progress": return "status-inprogress";
      case "Resolved": return "status-resolved";
      default: return "status-open";
    }
  };

  // Helper for Urgency Badge
  const getUrgencyBadge = (urg) => {
    switch (urg) {
      case "Emergency": return "badge badge-emergency";
      case "High": return "badge badge-high";
      case "Medium": return "badge badge-medium";
      case "Low": return "badge badge-low";
      default: return "badge badge-medium";
    }
  };

  // Add note to active modal ticket
  const [newNoteText, setNewNoteText] = useState("");
  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    onAddNote(selectedTicket.id, `Student Update: ${newNoteText}`);
    setNewNoteText("");
  };

  return (
    <div className="two-col-layout">
      {/* LEFT COLUMN: Vertical Stack */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* LEFT: File Complaint Form */}
        <div className="glass-card complaint-form-card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.4rem' }}>
            <PlusCircle size={22} className="text-indigo-400" />
            File a Campus Complaint
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Title / Main Issue</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Toilet clogging in Room 302 / WiFi keeps dropping"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Full Description</label>
              <textarea
                className="form-textarea"
                placeholder="Provide exact details of the complaint. Mention any prior issues or damage."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Exact Campus Location</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="e.g. Hostel Block C, Room 302 / Library Reading Hall"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
                <MapPin size={16} className="text-muted" style={{ position: 'absolute', left: '12px', top: '13px' }} />
              </div>
            </div>

            {/* Real-time Heuristics / AI Routing Simulator */}
            {aiResult && (
              <div className="ai-copilot-container">
                <div className="ai-header">
                  <Sparkles size={16} />
                  <span>AI Automated Router (Active Pilot)</span>
                </div>
                <div className="ai-grid">
                  <div className="ai-stat-box">
                    <div className="ai-stat-label">Auto-Routed Department</div>
                    <div className="ai-stat-val" style={{ fontSize: '0.8rem', color: '#818cf8' }}>
                      {aiResult.department}
                    </div>
                  </div>
                  <div className="ai-stat-box">
                    <div className="ai-stat-label">Assigned Category</div>
                    <div className="ai-stat-val">
                      <span className={`category-badge ${getCategoryClass(aiResult.category)}`}>
                        {aiResult.category}
                      </span>
                    </div>
                  </div>
                  <div className="ai-stat-box">
                    <div className="ai-stat-label">Estimated Urgency</div>
                    <div className="ai-stat-val">
                      <span className={getUrgencyBadge(aiResult.urgency)} style={{ fontSize: '0.7rem', padding: '0.1rem 0.5rem' }}>
                        {aiResult.urgency}
                      </span>
                    </div>
                  </div>
                  <div className="ai-stat-box">
                    <div className="ai-stat-label">Assigned SLA Guarantee</div>
                    <div className="ai-stat-val" style={{ color: '#fbbf24' }}>
                      {aiResult.slaHours} Hours
                    </div>
                  </div>
                  
                  <div className="confidence-bar">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.2rem', color: 'var(--text-secondary)' }}>
                      <span>Routing Confidence</span>
                      <span>{aiResult.confidenceScore}%</span>
                    </div>
                    <div className="confidence-track">
                      <div className="confidence-fill" style={{ width: `${aiResult.confidenceScore}%` }}></div>
                    </div>
                  </div>
                </div>
                {aiResult.matchedKeywords.length > 0 && (
                  <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <strong>Trigger Keywords: </strong>
                    {aiResult.matchedKeywords.map((k, idx) => (
                      <span key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1px 5px', borderRadius: '3px', marginSquare: '2px', color: '#c084fc', marginRight: '4px' }}>
                        {k}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.25rem' }}>
              <Send size={18} />
              File Ticket with Automated Routing
            </button>
          </form>
        </div>

        {/* Emergency Medical Helplines Widget */}
        <div className="glass-card" style={{ border: '1px solid rgba(239, 68, 68, 0.25)', boxShadow: '0 0 20px rgba(239, 68, 68, 0.05)', position: 'relative', overflow: 'hidden', padding: '1.25rem' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #ef4444, #f87171)' }}></div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
            <div style={{ background: 'rgba(239, 68, 68, 0.12)', color: '#f87171', padding: '0.6rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <HeartPulse size={22} style={{ filter: 'drop-shadow(0 0 4px rgba(239,68,68,0.4))' }} />
            </div>
            
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.1rem', color: '#f87171', fontWeight: '700', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.1rem' }}>
                Critical Health & Medical Emergency?
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: '1.4', marginBottom: '0.85rem' }}>
                For immediate life-saving support or ambulance dispatch, <strong>do not file a digital complaint ticket</strong>. Contact the campus emergency response network directly:
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', padding: '0.5rem 0.75rem', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: '500' }}>🚑 Campus Ambulance Dispatch (24/7)</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#ef4444', letterSpacing: '0.5px' }}>+91 99887 76655</span>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', padding: '0.5rem 0.75rem', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: '500' }}>🏥 Central Campus Clinic</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#818cf8', letterSpacing: '0.5px' }}>080-2345-6789</span>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', padding: '0.5rem 0.75rem', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: '500' }}>💜 Student Counseling & Mental Support</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#a855f7', letterSpacing: '0.5px' }}>1800-456-7890</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Student's Complaint Ticket History */}
      <div className="glass-card tickets-list-card">
        <div className="section-header">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.4rem' }}>
            <ClipboardList size={22} className="text-indigo-400" />
            My Registered Complaints
          </h2>
          <span className="badge badge-medium">
            {tickets.length} Total
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', maxHeight: '550px' }}>
          {tickets.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              <Shield size={40} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
              <p>No complaints filed yet. Use the left form to submit your first concern.</p>
            </div>
          ) : (
            tickets.map((ticket) => {
              // Calculate remaining SLA or elapsed SLA
              const createdDate = new Date(ticket.createdAt);
              const elapsedHours = (Date.now() - createdDate.getTime()) / (1000 * 60 * 60);
              const remainingHours = ticket.slaHours - elapsedHours;
              const isBreached = remainingHours < 0 && ticket.status !== "Resolved";

              return (
                <div 
                  key={ticket.id} 
                  className="ticket-item" 
                  onClick={() => setSelectedTicketId(ticket.id)}
                >
                  <div className="ticket-item-header">
                    <div className="ticket-item-title">{ticket.title}</div>
                    <span className={`status-badge ${getStatusClass(ticket.status)}`}>
                      {ticket.status}
                    </span>
                  </div>

                  <div className="ticket-item-meta">
                    <span className={`category-badge ${getCategoryClass(ticket.category)}`}>
                      {ticket.category}
                    </span>
                    <span className="meta-divider"></span>
                    <span className="location-text" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      <MapPin size={12} />
                      {ticket.location}
                    </span>
                    <span className="meta-divider"></span>
                    <span style={{ fontSize: '0.75rem' }}>
                      Filed: {new Date(ticket.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.5rem', fontSize: '0.75rem' }}>
                    <span className={getUrgencyBadge(ticket.urgency)} style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                      {ticket.urgency}
                    </span>
                    {ticket.status !== "Resolved" ? (
                      isBreached ? (
                        <span className="badge sla-breached" style={{ fontSize: '0.65rem' }}>
                          SLA Breached!
                        </span>
                      ) : (
                        <span className="sla-badge" style={{ color: remainingHours < 4 ? 'var(--color-crimson)' : 'var(--text-secondary)' }}>
                          SLA Limit: {Math.max(0, Math.round(remainingHours))} hours left
                        </span>
                      )
                    ) : (
                      <span className="sla-badge text-emerald-400" style={{ color: 'var(--color-emerald)' }}>
                        Resolved in {(elapsedHours).toFixed(1)}h
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* DETAIL VIEW MODAL */}
      {selectedTicket && (
        <div className="modal-overlay" onClick={() => setSelectedTicketId(null)}>
          <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedTicketId(null)}>
              <AlertCircle size={24} style={{ transform: 'rotate(45deg)' }} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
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

            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.75rem' }}>
              #{selectedTicket.id}: {selectedTicket.title}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <div>
                <strong className="form-label" style={{ display: 'block', marginBottom: '0.25rem' }}>Complaint Details</strong>
                <p style={{ color: 'var(--text-primary)', lineHeight: '1.5', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                  {selectedTicket.description}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'rgba(255,255,255,0.02)', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)' }}>
                <div>
                  <span className="form-label" style={{ fontSize: '0.75rem' }}>Location</span>
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', marginTop: '0.1rem' }}>{selectedTicket.location}</div>
                </div>
                <div>
                  <span className="form-label" style={{ fontSize: '0.75rem' }}>Assigned Department</span>
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', marginTop: '0.1rem' }}>{selectedTicket.department}</div>
                </div>
                <div>
                  <span className="form-label" style={{ fontSize: '0.75rem' }}>Staff Assigned</span>
                  <div style={{ fontWeight: '600', color: '#818cf8', marginTop: '0.1rem' }}>{selectedTicket.assignedTo || "Auto-Routing Center"}</div>
                </div>
                <div>
                  <span className="form-label" style={{ fontSize: '0.75rem' }}>SLA Target Commitment</span>
                  <div style={{ fontWeight: '600', color: '#fbbf24', marginTop: '0.1rem' }}>{selectedTicket.slaHours} Hours</div>
                </div>
              </div>

              {/* TIMELINE / AUDIT TRAIL */}
              <div>
                <strong className="form-label" style={{ display: 'block', marginBottom: '0.75rem' }}>Automated Audit Timeline</strong>
                <div className="timeline-container">
                  {selectedTicket.timeline.map((step, idx) => {
                    let stepClass = "timeline-step";
                    if (step.status === "Resolved") stepClass += " resolved";
                    else stepClass += " active";
                    return (
                      <div key={idx} className={stepClass}>
                        <div className="timeline-meta">
                          <span className="timeline-status">{step.status}</span>
                          <span>{new Date(step.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="timeline-note">{step.note}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CONVERSATION NOTES & REPLY */}
              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                <strong className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Ticket Discussion / Activity Logs</strong>
                
                {selectedTicket.notes && selectedTicket.notes.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', maxHeight: '180px', overflowY: 'auto' }}>
                    {selectedTicket.notes.map((note, idx) => (
                      <div 
                        key={idx} 
                        style={{ 
                          background: note.startsWith("Student") ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.03)', 
                          borderLeft: note.startsWith("Student") ? '3px solid var(--color-indigo)' : '3px solid rgba(255,255,255,0.2)',
                          padding: '0.5rem 0.75rem', 
                          borderRadius: '0 6px 6px 0', 
                          fontSize: '0.85rem' 
                        }}
                      >
                        {note}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ fontStyle: 'italic', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    No messages or comments posted yet.
                  </div>
                )}

                {selectedTicket.status !== "Resolved" && (
                  <form onSubmit={handleNoteSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="text" 
                      placeholder="Type a message or updates to staff..." 
                      className="form-input" 
                      style={{ flex: 1, padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                      value={newNoteText}
                      onChange={(e) => setNewNoteText(e.target.value)}
                    />
                    <button type="submit" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                      Post Msg
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
