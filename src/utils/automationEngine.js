// CampuSolve Automation Engine and Ticket Store

// 1. Initial High-Fidelity Mock Tickets
export const INITIAL_TICKETS = [
  {
    id: "CS-2026-1024",
    studentName: "Kamalika Boddu",
    studentEmail: "kamalika.boddu@campus.edu",
    title: "Hostel Block C Room 302 - Water leakage in toilet",
    description: "There is a continuous high-volume water leak from the flush pipe in our hostel room's bathroom. It is flooding the floor and causing a major safety risk as the tiles are very slippery. Please dispatch a plumber immediately.",
    category: "Plumbing",
    department: "Plumbing & Sanitization Department",
    location: "Hostel Block C, Room 302",
    urgency: "High",
    slaHours: 4,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    status: "In Progress",
    assignedTo: "Ramesh Kumar (Senior Plumber)",
    timeline: [
      { status: "Submitted", note: "Ticket successfully filed by student.", time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() },
      { status: "Auto-Routed", note: "AI classified category as 'Plumbing' and routed to 'Plumbing & Sanitization Department'. SLA set to 4 hours.", time: new Date(Date.now() - 4 * 60 * 60 * 1000 + 3000).toISOString() },
      { status: "In Progress", note: "Staff assigned technician Ramesh Kumar and updated status to In Progress.", time: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString() }
    ],
    notes: ["Technician sent to inspect the main inlet valve.", "Inlet valve closed temporarily; replacement pipe segment fetched from inventory."]
  },
  {
    id: "CS-2026-1025",
    studentName: "Aarav Sharma",
    studentEmail: "aarav.sharma@campus.edu",
    title: "Wi-Fi not working in Library 2nd Floor Reading Room",
    description: "The main campus Wi-Fi network (Campus-Secure) keeps disconnecting every 5 minutes in the Library reading room. When it does connect, the speed is less than 100 Kbps. I can't access my study materials for the mid-terms.",
    category: "IT & Internet",
    department: "Campus IT Support & Helpdesk",
    location: "Central Library, 2nd Floor",
    urgency: "Medium",
    slaHours: 8,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    status: "Open",
    assignedTo: "Unassigned",
    timeline: [
      { status: "Submitted", note: "Ticket successfully filed by student.", time: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() },
      { status: "Auto-Routed", note: "AI classified category as 'IT & Internet' and routed to 'Campus IT Support & Helpdesk'. SLA set to 8 hours.", time: new Date(Date.now() - 12 * 60 * 60 * 1000 + 4000).toISOString() }
    ],
    notes: []
  },
  {
    id: "CS-2026-1026",
    studentName: "Priya Patel",
    studentEmail: "priya.patel@campus.edu",
    title: "EMERGENCY: Sparking electrical outlet in Lab 404",
    description: "I noticed visible electrical sparks and a strong burning smell coming from the power socket next to Computer Desk 14 in Lab 404. We had to turn off the computer immediately. This is a severe fire hazard!",
    category: "Electrical",
    department: "Electrical Works Division",
    location: "Academic Block 2, Lab 404",
    urgency: "Emergency",
    slaHours: 2,
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(), // 45 mins ago
    status: "In Progress",
    assignedTo: "Sarah Jenkins (Electrical Safety Officer)",
    timeline: [
      { status: "Submitted", note: "Ticket successfully filed by student.", time: new Date(Date.now() - 45 * 60 * 1000).toISOString() },
      { status: "Auto-Routed", note: "AI triggered EMERGENCY protocol: routed to 'Electrical Works Division'. SLA set to 2 hours. Audio/Visual alarms sent to staff.", time: new Date(Date.now() - 45 * 60 * 1000 + 1000).toISOString() },
      { status: "In Progress", note: "Electrical Emergency unit dispatched. Safety officer Jenkins is on site.", time: new Date(Date.now() - 35 * 60 * 1000).toISOString() }
    ],
    notes: ["Main breaker for desk row 3 & 4 turned off.", "Inspecting socket wiring; heat damage identified."]
  },
  {
    id: "CS-2026-1027",
    studentName: "Rohan Das",
    studentEmail: "rohan.das@campus.edu",
    title: "Streetlight completely dark near Girls Hostel Gate",
    description: "The main streetlight between the Girls Hostel Gate and the Central Pathway is broken. The entire stretch of about 50 meters is in pitch darkness after 7:00 PM. It feels very unsafe to walk there alone at night.",
    category: "Security & Safety",
    department: "Campus Security & Safety Operations",
    location: "Main Pathway outside Girls Hostel",
    urgency: "High",
    slaHours: 4,
    createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(), // 20 hours ago (SLA Breached!)
    status: "Open",
    assignedTo: "Unassigned",
    timeline: [
      { status: "Submitted", note: "Ticket successfully filed by student.", time: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString() },
      { status: "Auto-Routed", note: "AI classified category as 'Security & Safety' and routed to 'Campus Security & Safety Operations'. SLA set to 4 hours.", time: new Date(Date.now() - 20 * 60 * 60 * 1000 + 2000).toISOString() }
    ],
    notes: []
  },
  {
    id: "CS-2026-1028",
    studentName: "Aditya Verma",
    studentEmail: "aditya.verma@campus.edu",
    title: "Insects found in dinner salad at Mess Hall 1",
    description: "Tonight at dinner, I and three other students found small bugs crawled in the fresh green salad served at Mess Hall 1. This is a severe hygiene issue and violates food safety standards. We need immediate inspection of the kitchen.",
    category: "Food & Mess",
    department: "Hostel Mess Management Committee",
    location: "Mess Hall 1, Dining Area",
    urgency: "High",
    slaHours: 4,
    createdAt: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString(), // 14 hours ago
    status: "Resolved",
    assignedTo: "Dr. Alok Sen (Mess Warden)",
    timeline: [
      { status: "Submitted", note: "Ticket successfully filed by student.", time: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString() },
      { status: "Auto-Routed", note: "AI classified category as 'Food & Mess' and routed to 'Hostel Mess Management Committee'. SLA set to 4 hours.", time: new Date(Date.now() - 14 * 60 * 60 * 1000 + 3000).toISOString() },
      { status: "In Progress", note: "M Warden assigned. Health team conducted visual audit of vegetable washing area.", time: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() },
      { status: "Resolved", note: "Mess provider fined. Washing protocols updated with organic sanitizing rinse. Audit reports filed.", time: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString() }
    ],
    notes: ["Audit completed. Vendor penalised with $500 penalty.", "Vegetable cleaner upgraded. Fresh stock verified."]
  },
  {
    id: "CS-2026-1029",
    studentName: "Aditya Verma",
    studentEmail: "aditya.verma@campus.edu",
    title: "Loud shouting and party music in Hostel Block C Room 304",
    description: "Some students are playing extremely loud EDM music and shouting in Room 304. It is past midnight (1:30 AM), and I cannot sleep. Tomorrow morning I have a final semester exam. I've asked them to lower the volume but they refused.",
    category: "Noise & Discipline",
    department: "Campus Disciplinary Committee & Hostel Warden Board",
    location: "Hostel Block C, 3rd Floor Room 304",
    urgency: "High",
    slaHours: 4,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    status: "Open",
    assignedTo: "Unassigned",
    timeline: [
      { status: "Submitted", note: "Ticket successfully filed by student.", time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
      { status: "Auto-Routed", note: "AI classified category as 'Noise & Discipline' and routed to 'Campus Disciplinary Committee & Hostel Warden Board'. SLA set to 4 hours.", time: new Date(Date.now() - 2 * 60 * 60 * 1000 + 4000).toISOString() }
    ],
    notes: []
  },
  {
    id: "CS-2026-1030",
    studentName: "Kamalika Boddu",
    studentEmail: "kamalika.boddu@campus.edu",
    title: "Exam schedule conflict between Machine Learning and Database Systems",
    description: "The draft exam timetable lists both the Machine Learning final exam and the Database Systems final exam on the same morning slot (9:00 AM - 12:00 PM, June 5th). Since both are core courses for the CS program, many students have a clash. Please reschedule one of the papers.",
    category: "Academics",
    department: "Academic Affairs & Registrar Office",
    location: "Administrative Block 1, Registrar Wing",
    urgency: "High",
    slaHours: 4,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    status: "Open",
    assignedTo: "Unassigned",
    timeline: [
      { status: "Submitted", note: "Ticket successfully filed by student.", time: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() },
      { status: "Auto-Routed", note: "AI classified category as 'Academics' and routed to 'Academic Affairs & Registrar Office'. SLA set to 4 hours.", time: new Date(Date.now() - 1 * 60 * 60 * 1000 + 2000).toISOString() }
    ],
    notes: []
  }
];

// 2. Keyword Categories Heuristics Configuration
export const AUTOMATION_RULES = [
  {
    category: "Plumbing",
    keywords: ["leak", "water", "pipe", "tap", "clog", "toilet", "shower", "flush", "sink", "basin", "plumber", "flooding", "drip", "blockage", "overflow", "burst", "drain", "dampness", "leakage"],
    department: "Plumbing & Sanitization Department",
    defaultUrgency: "Medium",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "IT & Internet",
    keywords: ["wifi", "wi-fi", "internet", "network", "login", "portal", "moodle", "ethernet", "password", "server", "router", "speed", "disconnect", "connection", "router", "bandwidth", "offline", "slow internet", "signals"],
    department: "Campus IT Support & Helpdesk",
    defaultUrgency: "Medium",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Electrical",
    keywords: ["spark", "electrical", "outlet", "socket", "shock", "breaker", "wire", "switchboard", "fuse", "power cut", "voltage", "current", "fan", "light bulb", "sparking", "wiring", "power", "socket", "blackout", "short circuit"],
    department: "Electrical Works Division",
    defaultUrgency: "High",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Security & Safety",
    keywords: ["theft", "lost", "stolen", "stranger", "gate", "light", "dark", "harassment", "guard", "camera", "cctv", "patrol", "threat", "fight", "unsafe", "trespass", "broken light", "darkness", "unauthorized"],
    department: "Campus Security & Safety Operations",
    defaultUrgency: "High",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Food & Mess",
    keywords: ["food", "mess", "meal", "lunch", "dinner", "breakfast", "hygiene", "hair", "insect", "bug", "rotten", "taste", "caterer", "cook", "water cooler", "unclean mess", "stale", "undercooked", "caterer kitchen"],
    department: "Hostel Mess Management Committee",
    defaultUrgency: "Medium",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Infrastructure & Lift",
    keywords: ["lift", "elevator", "classroom", "bench", "whiteboard", "projector", "wall", "ceiling", "stairs", "door", "window", "furniture", "cracked", "broken", "elevator maintenance", "cracked wall", "ceiling leak", "broken chair"],
    department: "Campus General Maintenance & Civil Division",
    defaultUrgency: "Low",
    slaMap: { Emergency: 4, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Noise & Discipline",
    keywords: ["noise", "loud", "music", "shouting", "screaming", "party", "disturb", "disturbance", "discipline", "fighting", "quarrel", "argument", "mid-night", "sleep", "roommate", "annoying", "volume", "hostel peace", "brawl", "screams", "loud speaker", "speakers"],
    department: "Campus Disciplinary Committee & Hostel Warden Board",
    defaultUrgency: "Medium",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Academics",
    keywords: ["exam", "grade", "professor", "class", "lecture", "course", "registration", "syllabus", "attendance", "transcript", "admission", "marks", "result", "cgpa", "gpa", "academics", "faculty", "timetable", "schedule", "assignment", "homework", "exam timetable", "mid-term", "quiz", "tests", "test", "credits", "curriculum"],
    department: "Academic Affairs & Registrar Office",
    defaultUrgency: "Medium",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Sports",
    keywords: ["sports", "gym", "court", "ground", "stadium", "pool", "swimming", "football", "cricket", "basketball", "badminton", "tennis", "athletics", "coaching", "coach", "equipment", "tournament", "match", "fitness", "locker", "pitch"],
    department: "Sports & Athletics Department",
    defaultUrgency: "Medium",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Clubs",
    keywords: ["club", "society", "event", "fest", "auditorium", "seminar", "cultural", "registration", "membership", "funding", "budget", "permission", "activity", "activities", "workshop", "symposium", "gathering", "annual fest", "technical club", "music club", "drama club", "dance club"],
    department: "Clubs & Student Societies Council",
    defaultUrgency: "Medium",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  },
  {
    category: "Hygiene",
    keywords: [
      "sanitary pad availability issue", "sanitary vending machine not working", "disposal bin overflow",
      "washroom hygiene issue", "lack of water in washrooms", "unclean toilets", "hygiene product shortage",
      "sanitary pad", "sanitary pads", "vending machine", "disposal bin", "disposal bins", "overflow",
      "hygiene issue", "washroom", "washrooms", "unclean toilet", "unclean toilets", "toilet", "toilets",
      "hygiene product", "hygiene products", "product shortage", "shortage", "lack of water", "no water",
      "dirty toilet", "dirty toilets", "dirty washroom", "dirty washrooms", "restroom", "restrooms",
      "soap dispenser", "soap shortage", "handwash", "hand wash", "hygine", "hygiene"
    ],
    department: "Hostel Hygiene & Sanitization Committee",
    defaultUrgency: "High",
    slaMap: { Emergency: 2, High: 4, Medium: 8, Low: 24 }
  }
];

// 3. Automated Heuristics Engine
export function runClassifier(title = "", description = "") {
  const combinedText = `${title} ${description}`.toLowerCase();
  
  // A. Determine Urgency Heuristic First
  let urgency = "Medium";
  const emergencyKeywords = ["emergency", "spark", "shock", "fire", "danger", "hazard", "harass", "threat", "immediate", "hurt", "injured"];
  const highKeywords = ["leak", "flood", "broken", "theft", "stolen", "dark", "night", "insect", "bug", "exams", "mid-term", "deadline", "shouting", "screaming", "fight", "loud music", "party"];
  const lowKeywords = ["slow", "quality", "clean", "dust", "paint", "noise", "routine", "complaint", "feedback", "annoying", "signals"];

  const hasEmergency = emergencyKeywords.some(keyword => combinedText.includes(keyword));
  const hasHigh = highKeywords.some(keyword => combinedText.includes(keyword));
  const hasLow = lowKeywords.some(keyword => combinedText.includes(keyword));

  if (hasEmergency) {
    urgency = "Emergency";
  } else if (hasHigh) {
    urgency = "High";
  } else if (hasLow) {
    urgency = "Low";
  }

  // B. Detect Category & Department via Keyword Scoring
  let bestCategory = "General Works";
  let bestDept = "Campus General Maintenance & Civil Division";
  let maxScore = 0;
  let matchedKeywords = [];

  AUTOMATION_RULES.forEach(rule => {
    let score = 0;
    let matches = [];
    rule.keywords.forEach(keyword => {
      // Add weight if keyword is found in title vs description
      if (title.toLowerCase().includes(keyword)) {
        score += 3;
        matches.push(keyword);
      }
      if (description.toLowerCase().includes(keyword)) {
        score += 1;
        if (!matches.includes(keyword)) matches.push(keyword);
      }
    });

    if (score > maxScore) {
      maxScore = score;
      bestCategory = rule.category;
      bestDept = rule.department;
      matchedKeywords = matches;
    }
  });

  if (maxScore === 0) {
    bestCategory = "Go to Admin Office";
    bestDept = "Campus Administration Main Office";
  }

  // Fetch SLA Hours based on final Category and Urgency
  const matchedRule = AUTOMATION_RULES.find(r => r.category === bestCategory);
  let slaHours = 24; // fallback
  if (matchedRule) {
    slaHours = matchedRule.slaMap[urgency] || matchedRule.slaMap["Medium"];
  } else {
    // General fallback
    const fallbackSla = { Emergency: 2, High: 4, Medium: 8, Low: 24 };
    slaHours = fallbackSla[urgency];
  }

  return {
    category: bestCategory,
    department: bestDept,
    urgency,
    slaHours,
    confidenceScore: maxScore > 0 ? Math.min(Math.round((maxScore / 6) * 100), 100) : 0,
    matchedKeywords
  };
}

// 4. One-Click AI Response Draft Generator
export function generateSmartReply(ticket) {
  const { studentName, category, location, urgency, id } = ticket;
  
  const baseGreetings = `Hi ${studentName},\n\nThank you for raising ticket #${id} regarding the ${category} issue. `;
  
  let body = "";
  let closing = `\n\nBest regards,\nCampus Resolve Automated Dispatcher & Operations Unit`;

  switch (category) {
    case "Plumbing":
      body = `We have auto-routed this to our Plumbing & Sanitization team. A technician has been assigned to visit your location at "${location}" within our standard SLA. They will inspect the water inlets and resolve any leakage or clogging immediately.`;
      break;
    case "IT & Internet":
      body = `Our Campus Network Center team has received this report. They are monitoring the wireless access points and switch configurations serving "${location}". They will perform an on-site hardware diagnosis to restore stable connection speeds.`;
      break;
    case "Electrical":
      if (urgency === "Emergency") {
        body = `CRITICAL NOTICE: Our Electrical Emergency Unit has been dispatched to "${location}" on high priority. Standard safety protocols dictate turning off main breaker switches in this zone until the socket/wiring sparks are resolved. Please stay safe and clear of the affected outlet.`;
      } else {
        body = `Our Electrical Maintenance Unit has scheduled a technician to inspect and fix the fixture at "${location}". They will carry spare switches/fixtures to resolve this inside our standard SLA timeline.`;
      }
      break;
    case "Security & Safety":
      body = `We take student safety extremely seriously. A Campus Security Officer has been alerted about the conditions at "${location}". Our evening patrol officers will pay special attention to this area, and a work order has been placed to fix any broken security apparatuses or streetlights.`;
      break;
    case "Food & Mess":
      body = `This ticket has been escalated to the Hostel Mess Management Committee and the Chief Warden. A surprise sanitary and food safety audit is being scheduled for the kitchen at "${location}". We will enforce strict hygiene standards and penalty clauses with the food provider.`;
      break;
    case "Infrastructure & Lift":
      body = `Our Civil and Campus Infrastructure Division is processing this request. Maintenance personnel will head to "${location}" to perform structural repairs, cleanings, or mechanical tests as detailed in your report.`;
      break;
    case "Noise & Discipline":
      body = `We have received your noise and discipline report at "${location}". A hostel warden and security patrol unit have been dispatched to inspect the zone and enforce campus quiet hours immediately. Please remain inside your quarters.`;
      break;
    case "Academics":
      body = `We have auto-routed this to the Academic Affairs & Registrar Office. Your inquiry regarding exams, classes, or grades is being reviewed by our academic coordinators. They will get back to you shortly with specific guidance.`;
      break;
    case "Sports":
      body = `We have auto-routed this to the Sports & Athletics Department. Our facilities team or coach in charge will inspect the court, field, or gym apparatus at "${location}". We will work to resolve the issue or replace any damaged sports gear inside our standard SLA.`;
      break;
    case "Clubs":
      body = `Your complaint regarding student clubs/societies has been routed to the Clubs & Student Societies Council. A student activities coordinator will review your request regarding events, permissions, or club registrations at "${location}" and get back to you within the standard SLA.`;
      break;
    case "Hygiene":
      body = `We have auto-routed this to the Hostel Hygiene & Sanitization Committee. A cleaning crew and inventory dispatcher are being sent to "${location}" to address the hygiene issue, restock sanitary pads/hygiene supplies, and verify the operation of disposal bins and vending machines.`;
      break;
    case "Go to Admin Office":
      body = `Since no specific service category matched your request, this has been auto-routed to the Campus Administration Main Office. Please proceed to the Admin Office for direct guidance or wait for our office staff to follow up shortly.`;
      break;
    default:
      body = `We have received your campus complaint about "${location}". It has been successfully routed to our Facilities Management Division. We are assigning a resolver to review the details and take corrective actions shortly.`;
      break;
  }

  return `${baseGreetings}${body}${closing}`;
}
