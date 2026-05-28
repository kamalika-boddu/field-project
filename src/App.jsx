import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import StudentPortal from "./components/StudentPortal";
import AdminDashboard from "./components/AdminDashboard";
import AutomationPanel from "./components/AutomationPanel";
import AdminLogin from "./components/AdminLogin";
import { INITIAL_TICKETS } from "./utils/automationEngine";

export default function App() {
  const [currentView, setCurrentView] = useState("student");
  const [tickets, setTickets] = useState([]);
  const [selectedTicketId, setSelectedTicketId] = useState(null);

  // Administrative & Rules Authentication State (Session Persisted)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem("campu_solve_admin_authenticated") === "true";
  });

  const [isRulesAuthenticated, setIsRulesAuthenticated] = useState(() => {
    return sessionStorage.getItem("campu_solve_rules_authenticated") === "true";
  });

  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    sessionStorage.setItem("campu_solve_admin_authenticated", "true");
  };

  const handleRulesLoginSuccess = () => {
    setIsRulesAuthenticated(true);
    sessionStorage.setItem("campu_solve_rules_authenticated", "true");
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setIsRulesAuthenticated(false);
    sessionStorage.removeItem("campu_solve_admin_authenticated");
    sessionStorage.removeItem("campu_solve_rules_authenticated");
    setCurrentView("student");
  };

  // Load initial tickets from local storage or load mock data
  useEffect(() => {
    const savedTickets = localStorage.getItem("campu_solve_tickets");
    if (savedTickets) {
      try {
        const parsed = JSON.parse(savedTickets);
        const filtered = parsed.filter(t => t.category !== "Medical & Health");
        setTickets(filtered);
        localStorage.setItem("campu_solve_tickets", JSON.stringify(filtered));
      } catch (e) {
        setTickets(INITIAL_TICKETS);
      }
    } else {
      setTickets(INITIAL_TICKETS);
      localStorage.setItem("campu_solve_tickets", JSON.stringify(INITIAL_TICKETS));
    }
  }, []);

  // Save tickets to local storage helper
  const saveTickets = (updatedTickets) => {
    setTickets(updatedTickets);
    localStorage.setItem("campu_solve_tickets", JSON.stringify(updatedTickets));
  };

  // Add Ticket Handler
  const handleAddTicket = (newTicketData) => {
    const randomId = `CS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const currentTime = new Date().toISOString();

    const fullTicket = {
      id: randomId,
      studentName: newTicketData.studentName,
      studentEmail: newTicketData.studentEmail,
      title: newTicketData.title,
      description: newTicketData.description,
      location: newTicketData.location,
      category: newTicketData.category,
      department: newTicketData.department,
      urgency: newTicketData.urgency,
      slaHours: newTicketData.slaHours,
      createdAt: currentTime,
      status: "Open",
      assignedTo: "Unassigned",
      timeline: [
        {
          status: "Submitted",
          note: "Ticket successfully filed by student.",
          time: currentTime
        },
        {
          status: "Auto-Routed",
          note: `AI classified category as '${newTicketData.category}' and routed to '${newTicketData.department}'. SLA set to ${newTicketData.slaHours} hours.`,
          time: new Date(Date.now() + 1000).toISOString()
        }
      ],
      notes: []
    };

    const updated = [fullTicket, ...tickets];
    saveTickets(updated);
  };

  // Update Status Handler
  const handleUpdateStatus = (ticketId, newStatus, auditNote) => {
    const currentTime = new Date().toISOString();
    const updated = tickets.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          status: newStatus,
          timeline: [
            ...ticket.timeline,
            {
              status: newStatus,
              note: auditNote,
              time: currentTime
            }
          ]
        };
      }
      return ticket;
    });
    saveTickets(updated);
  };

  // Add note/comment handler
  const handleAddNote = (ticketId, noteText) => {
    const updated = tickets.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          notes: [...(ticket.notes || []), noteText]
        };
      }
      return ticket;
    });
    saveTickets(updated);
  };

  // Assign Resolver/Staff handler
  const handleAssignResolver = (ticketId, resolverName) => {
    const currentTime = new Date().toISOString();
    const updated = tickets.map(ticket => {
      if (ticket.id === ticketId) {
        const isCurrentlyOpen = ticket.status === "Open";
        const newStatus = isCurrentlyOpen ? "In Progress" : ticket.status;
        
        const newTimeline = [
          ...ticket.timeline,
          {
            status: "Assigned",
            note: `Dispatcher assigned resolver: ${resolverName}.`,
            time: currentTime
          }
        ];

        if (isCurrentlyOpen) {
          newTimeline.push({
            status: "In Progress",
            note: `Status auto-promoted to In Progress on assignment.`,
            time: new Date(Date.now() + 500).toISOString()
          });
        }

        return {
          ...ticket,
          assignedTo: resolverName,
          status: newStatus,
          timeline: newTimeline
        };
      }
      return ticket;
    });
    saveTickets(updated);
  };

  return (
    <div className="app-container">
      {/* Dynamic Navigation Header */}
      <Header 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        tickets={tickets} 
        isAdminAuthenticated={isAdminAuthenticated || isRulesAuthenticated}
        onLogout={handleLogout}
      />

      {/* Pages switcher */}
      <main>
        {currentView === "student" && (
          <StudentPortal 
            tickets={tickets} 
            onAddTicket={handleAddTicket} 
            onAddNote={handleAddNote}
            selectedTicketId={selectedTicketId}
            setSelectedTicketId={setSelectedTicketId}
          />
        )}
        
        {currentView === "admin" && (
          isAdminAuthenticated ? (
            <AdminDashboard 
              tickets={tickets} 
              onUpdateTicketStatus={handleUpdateStatus} 
              onAddNote={handleAddNote}
              onAssignResolver={handleAssignResolver}
            />
          ) : (
            <AdminLogin onLoginSuccess={handleLoginSuccess} />
          )
        )}

        {currentView === "rules" && (
          isRulesAuthenticated ? (
            <AutomationPanel />
          ) : (
            <AdminLogin 
              onLoginSuccess={handleRulesLoginSuccess} 
              gateTitle="Automation Gatekeeper"
              gateSubtitle="Enter system routing key to access automation controls"
              requiredPassword="rules123"
            />
          )
        )}
      </main>
    </div>
  );
}
