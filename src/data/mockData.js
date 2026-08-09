// Mock Data for North Valley University (NVU) Campus Parking Management Information System (CPMS)

export const initialFacilities = [
  {
    id: "PF-001",
    name: "Student Lot A",
    code: "P-A",
    type: "Student",
    location: "East Campus (Near Science Complex)",
    capacity: 800,
    occupied: 612,
    available: 188,
    status: "Operational",
    hourlyRate: "$1.50/hr",
    permitTypesAllowed: ["Student Standard", "Student Resident", "EV Student"],
    features: ["EV Charging (8)", "CCTV Monitored", "Lighting", "Accessible Spaces (24)"]
  },
  {
    id: "PF-002",
    name: "Faculty Lot B",
    code: "P-B",
    type: "Faculty",
    location: "North Campus (Near Administration)",
    capacity: 350,
    occupied: 276,
    available: 74,
    status: "Operational",
    hourlyRate: "Permit Only",
    permitTypesAllowed: ["Faculty Executive", "Staff Preferred", "VIP Guest"],
    features: ["Reserved Slots", "Gated Access", "Security Guard", "Covered Walkway"]
  },
  {
    id: "PF-003",
    name: "Visitor Lot C",
    code: "P-C",
    type: "Visitor",
    location: "Main Gate (Near Welcome Center)",
    capacity: 150,
    occupied: 118,
    available: 32,
    status: "Operational",
    hourlyRate: "$3.00/hr",
    permitTypesAllowed: ["Visitor Pass", "Event Pass", "Temporary Access"],
    features: ["Pay Kiosk", "Validation Center", "Information Desk", "Shuttle Stop"]
  },
  {
    id: "PF-004",
    name: "North Parking Garage",
    code: "P-D",
    type: "Mixed",
    location: "North Campus (Multi-Level)",
    capacity: 600,
    occupied: 390,
    available: 210,
    status: "Operational",
    hourlyRate: "$2.00/hr",
    permitTypesAllowed: ["Student Standard", "Faculty Executive", "Staff Preferred", "Visitor Pass"],
    features: ["4 Multi-Level Floors", "Elevators", "EV Fast Charging (12)", "24/7 Security Patrol"]
  },
  {
    id: "PF-005",
    name: "South Parking Garage",
    code: "P-E",
    type: "Mixed",
    location: "South Campus (Near Athletic Center)",
    capacity: 450,
    occupied: 320,
    available: 130,
    status: "Operational",
    hourlyRate: "$2.00/hr",
    permitTypesAllowed: ["Student Standard", "Faculty Executive", "Visitor Pass"],
    features: ["Multi-Level Structure", "Event Parking Clearance", "Automated Pay Station"]
  },
  {
    id: "PF-006",
    name: "Service & Loading Zone",
    code: "P-F",
    type: "Service",
    location: "Campus Logistics Hub (Behind Quad)",
    capacity: 100,
    occupied: 66,
    available: 34,
    status: "Operational",
    hourlyRate: "Authorized Only",
    permitTypesAllowed: ["Service Vehicle", "Contractor Clearance", "Emergency Pass"],
    features: ["Heavy Loading Dock", "Security Gate", "Logistics Clearance Station"]
  }
];

export const initialPermits = [
  { id: "PRM-2026-001", applicant: "Sarah Johnson", userType: "Student", email: "s.johnson@nvu.edu", vehicleNumber: "NVU-1024", vehicleModel: "Honda Civic (Blue)", vehicleType: "Sedan", zone: "Student Lot A", issueDate: "2026-08-01", expiryDate: "2027-07-31", status: "Active" },
  { id: "PRM-2026-002", applicant: "Dr. Emily Carter", userType: "Faculty", email: "e.carter@nvu.edu", vehicleNumber: "NVU-8821", vehicleModel: "Tesla Model 3 (White)", vehicleType: "EV", zone: "Faculty Lot B", issueDate: "2026-07-15", expiryDate: "2027-07-14", status: "Active" },
  { id: "PRM-2026-003", applicant: "Marcus Vance", userType: "Staff", email: "m.vance@nvu.edu", vehicleNumber: "NVU-3310", vehicleModel: "Toyota RAV4 (Silver)", vehicleType: "SUV", zone: "North Parking Garage", issueDate: "2026-01-10", expiryDate: "2026-12-31", status: "Active" },
  { id: "PRM-2026-004", applicant: "David Chen", userType: "Student", email: "d.chen@nvu.edu", vehicleNumber: "NVU-7742", vehicleModel: "Ford Mustang (Black)", vehicleType: "Coupe", zone: "Student Lot A", issueDate: "2026-08-05", expiryDate: "2027-08-04", status: "Active" },
  { id: "PRM-2026-005", applicant: "Prof. Robert Thorne", userType: "Faculty", email: "r.thorne@nvu.edu", vehicleNumber: "NVU-9905", vehicleModel: "BMW 5 Series (Dark Gray)", vehicleType: "Sedan", zone: "Faculty Lot B", issueDate: "2025-08-15", expiryDate: "2026-08-14", status: "Active" },
  { id: "PRM-2026-006", applicant: "Elena Rostova", userType: "Student", email: "e.rostova@nvu.edu", vehicleNumber: "NVU-5523", vehicleModel: "Hyundai Elantra (Red)", vehicleType: "Sedan", zone: "South Parking Garage", issueDate: "2026-08-02", expiryDate: "2027-08-01", status: "Active" },
  { id: "PRM-2026-007", applicant: "James Miller", userType: "Staff", email: "j.miller@nvu.edu", vehicleNumber: "NVU-4411", vehicleModel: "Chevrolet Tahoe (Black)", vehicleType: "SUV", zone: "North Parking Garage", issueDate: "2026-03-01", expiryDate: "2027-02-28", status: "Active" },
  { id: "PRM-2026-008", applicant: "Samantha Hayes", userType: "Student", email: "s.hayes@nvu.edu", vehicleNumber: "NVU-2098", vehicleModel: "Nissan Sentra (White)", vehicleType: "Sedan", zone: "Student Lot A", issueDate: "2025-08-01", expiryDate: "2026-07-31", status: "Expired" },
  { id: "PRM-2026-009", applicant: "Dr. Aris Thorne", userType: "Faculty", email: "a.thorne@nvu.edu", vehicleNumber: "NVU-6120", vehicleModel: "Audi A6 (Silver)", vehicleType: "Sedan", zone: "Faculty Lot B", issueDate: "2026-08-08", expiryDate: "2027-08-07", status: "Pending" },
  { id: "PRM-2026-010", applicant: "Michael Scott", userType: "Staff", email: "m.scott@nvu.edu", vehicleNumber: "NVU-1199", vehicleModel: "Chrysler Pacifica (White)", vehicleType: "Minivan", zone: "Service & Loading Zone", issueDate: "2026-02-15", expiryDate: "2027-02-14", status: "Active" },
  { id: "PRM-2026-011", applicant: "Jessica Taylor", userType: "Student", email: "j.taylor@nvu.edu", vehicleNumber: "NVU-8451", vehicleModel: "Subaru Outback (Green)", vehicleType: "Wagon", zone: "Student Lot A", issueDate: "2026-08-06", expiryDate: "2027-08-05", status: "Active" },
  { id: "PRM-2026-012", applicant: "Prof. Alan Grant", userType: "Faculty", email: "a.grant@nvu.edu", vehicleNumber: "NVU-3329", vehicleModel: "Jeep Wrangler (Green)", vehicleType: "SUV", zone: "Faculty Lot B", issueDate: "2026-05-10", expiryDate: "2027-05-09", status: "Active" },
  { id: "PRM-2026-013", applicant: "Carlos Gutierrez", userType: "Student", email: "c.gutierrez@nvu.edu", vehicleNumber: "NVU-7711", vehicleModel: "Mazda 3 (Blue)", vehicleType: "Hatchback", zone: "South Parking Garage", issueDate: "2026-08-07", expiryDate: "2027-08-06", status: "Active" },
  { id: "PRM-2026-014", applicant: "Rachel Green", userType: "Student", email: "r.green@nvu.edu", vehicleNumber: "NVU-9021", vehicleModel: "VW Golf (Silver)", vehicleType: "Hatchback", zone: "Student Lot A", issueDate: "2026-01-15", expiryDate: "2026-08-15", status: "Suspended" },
  { id: "PRM-2026-015", applicant: "Dr. Leonard Hofstadter", userType: "Faculty", email: "l.hofstadter@nvu.edu", vehicleNumber: "NVU-4882", vehicleModel: "Toyota Prius (Red)", vehicleType: "EV", zone: "Faculty Lot B", issueDate: "2026-08-08", expiryDate: "2027-08-07", status: "Pending" }
];

export const initialReservations = [
  { id: "RES-2026-091", user: "Alexander Wright", userType: "Faculty", facility: "Faculty Lot B", spotCode: "B-42", date: "2026-08-09", startTime: "08:00 AM", endTime: "05:00 PM", vehicleNumber: "NVU-9921", status: "Confirmed" },
  { id: "RES-2026-092", user: "Chloe Bennett", userType: "Student", facility: "Student Lot A", spotCode: "A-118", date: "2026-08-09", startTime: "09:30 AM", endTime: "03:30 PM", vehicleNumber: "NVU-4109", status: "Confirmed" },
  { id: "RES-2026-093", user: "Dr. Samuel Jackson", userType: "Faculty", facility: "North Parking Garage", spotCode: "D-204", date: "2026-08-09", startTime: "10:00 AM", endTime: "04:00 PM", vehicleNumber: "NVU-8102", status: "Confirmed" },
  { id: "RES-2026-094", user: "Kevin Bacon (Guest Speaker)", userType: "Visitor", facility: "Visitor Lot C", spotCode: "C-12", date: "2026-08-09", startTime: "11:00 AM", endTime: "02:00 PM", vehicleNumber: "NVU-6631", status: "Confirmed" },
  { id: "RES-2026-095", user: "Sophia Martinez", userType: "Student", facility: "South Parking Garage", spotCode: "E-88", date: "2026-08-09", startTime: "12:00 PM", endTime: "06:00 PM", vehicleNumber: "NVU-3392", status: "Pending" },
  { id: "RES-2026-096", user: "Liam O'Connor", userType: "Student", facility: "Student Lot A", spotCode: "A-305", date: "2026-08-09", startTime: "01:00 PM", endTime: "07:00 PM", vehicleNumber: "NVU-1288", status: "Confirmed" },
  { id: "RES-2026-097", user: "Dr. Elizabeth Reed", userType: "Faculty", facility: "Faculty Lot B", spotCode: "B-09", date: "2026-08-10", startTime: "08:30 AM", endTime: "04:30 PM", vehicleNumber: "NVU-7734", status: "Confirmed" },
  { id: "RES-2026-098", user: "BioTech Research Team", userType: "Contractor", facility: "Service & Loading Zone", spotCode: "F-04", date: "2026-08-10", startTime: "07:00 AM", endTime: "06:00 PM", vehicleNumber: "NVU-SRV09", status: "Confirmed" },
  { id: "RES-2026-099", user: "Grace Hopper Foundation", userType: "Visitor", facility: "Visitor Lot C", spotCode: "C-01", date: "2026-08-10", startTime: "09:00 AM", endTime: "05:00 PM", vehicleNumber: "NVU-8820", status: "Confirmed" },
  { id: "RES-2026-100", user: "Hannah Abbott", userType: "Student", facility: "Student Lot A", spotCode: "A-54", date: "2026-08-10", startTime: "10:00 AM", endTime: "02:00 PM", vehicleNumber: "NVU-5431", status: "Completed" },
  { id: "RES-2026-101", user: "Prof. Charles Xavier", userType: "Faculty", facility: "Faculty Lot B", spotCode: "B-01", date: "2026-08-09", startTime: "07:30 AM", endTime: "06:00 PM", vehicleNumber: "NVU-0001", status: "Confirmed" },
  { id: "RES-2026-102", user: "Benjamin Franklin", userType: "Visitor", facility: "Visitor Lot C", spotCode: "C-25", date: "2026-08-09", startTime: "02:00 PM", endTime: "05:00 PM", vehicleNumber: "NVU-1776", status: "Cancelled" }
];

export const initialViolations = [
  { id: "VL-2026-018", vehicleNumber: "NVU-9021", permitId: "PRM-2026-014", location: "Student Lot A", violationType: "Unauthorized Parking", date: "2026-08-09 10:15 AM", reportedBy: "Officer T. Jenkins (Security)", fineAmount: "$50", status: "Open", notes: "Parked with suspended permit." },
  { id: "VL-2026-019", vehicleNumber: "NVU-2098", permitId: "PRM-2026-008", location: "Faculty Lot B", violationType: "Wrong Zone", date: "2026-08-09 09:40 AM", reportedBy: "Automated LPR Camera #4", fineAmount: "$35", status: "Open", notes: "Student permit vehicle parked in Faculty Zone B." },
  { id: "VL-2026-020", vehicleNumber: "COMM-772", permitId: "N/A", location: "North Parking Garage", violationType: "Expired Permit", date: "2026-08-08 04:20 PM", reportedBy: "Officer M. Rodriguez", fineAmount: "$45", status: "Under Review", notes: "Appealed by guest stating machine outage." },
  { id: "VL-2026-021", vehicleNumber: "NVU-9901", permitId: "PRM-2026-002", location: "Service & Loading Zone", violationType: "Fire Lane Violation", date: "2026-08-08 02:10 PM", reportedBy: "Campus Safety Patrol", fineAmount: "$150", status: "Open", notes: "Blocking emergency access bay 2." },
  { id: "VL-2026-022", vehicleNumber: "NVU-4410", permitId: "N/A", location: "Visitor Lot C", violationType: "Expired Permit", date: "2026-08-07 05:00 PM", reportedBy: "Parking Kiosk Auto-Flag", fineAmount: "$30", status: "Resolved", notes: "Paid online via kiosk portal." },
  { id: "VL-2026-023", vehicleNumber: "NVU-8812", permitId: "PRM-2026-011", location: "Student Lot A", violationType: "Blocking Access", date: "2026-08-07 11:30 AM", reportedBy: "Officer T. Jenkins", fineAmount: "$60", status: "Resolved", notes: "Double parked blocking stall A-42." },
  { id: "VL-2026-024", vehicleNumber: "TEX-9041", permitId: "N/A", location: "Faculty Lot B", violationType: "Unauthorized Parking", date: "2026-08-06 01:15 PM", reportedBy: "Officer M. Rodriguez", fineAmount: "$75", status: "Resolved", notes: "Non-university vehicle in reserved dean spot." },
  { id: "VL-2026-025", vehicleNumber: "NVU-3310", permitId: "PRM-2026-003", location: "South Parking Garage", violationType: "Reserved Space Violation", date: "2026-08-05 09:10 AM", reportedBy: "Automated LPR Camera #2", fineAmount: "$40", status: "Resolved", notes: "Parked in designated EV spot without charging." },
  { id: "VL-2026-026", vehicleNumber: "NVU-1024", permitId: "PRM-2026-001", location: "Visitor Lot C", violationType: "Wrong Zone", date: "2026-08-04 03:45 PM", reportedBy: "Officer T. Jenkins", fineAmount: "$35", status: "Resolved", notes: "Student permit parked in visitor timed space." },
  { id: "VL-2026-027", vehicleNumber: "NVU-5523", permitId: "PRM-2026-006", location: "Service & Loading Zone", violationType: "Blocking Access", date: "2026-08-03 10:00 AM", reportedBy: "Logistics Manager", fineAmount: "$50", status: "Resolved", notes: "Parked in loading dock loading bay." },
  { id: "VL-2026-028", vehicleNumber: "FL-8831", permitId: "N/A", location: "North Parking Garage", violationType: "Unauthorized Parking", date: "2026-08-02 08:30 PM", reportedBy: "Campus Patrol", fineAmount: "$50", status: "Open", notes: "Overnight parking without permit." },
  { id: "VL-2026-029", vehicleNumber: "NVU-7742", permitId: "PRM-2026-004", location: "Faculty Lot B", violationType: "Wrong Zone", date: "2026-08-01 02:20 PM", reportedBy: "Officer M. Rodriguez", fineAmount: "$35", status: "Under Review", notes: "Student claimed temporary pass provided." },
  { id: "VL-2026-030", vehicleNumber: "NVU-1199", permitId: "PRM-2026-010", location: "Visitor Lot C", violationType: "Reserved Space Violation", date: "2026-07-30 11:15 AM", reportedBy: "Officer T. Jenkins", fineAmount: "$50", status: "Resolved", notes: "Staff vehicle in ADA spot without decal." },
  { id: "VL-2026-031", vehicleNumber: "NY-4421", permitId: "N/A", location: "South Parking Garage", violationType: "Fire Lane Violation", date: "2026-07-28 04:50 PM", reportedBy: "Campus Fire Marshal", fineAmount: "$150", status: "Open", notes: "Parked in red zone near hydrant." },
  { id: "VL-2026-032", vehicleNumber: "NVU-6120", permitId: "PRM-2026-009", location: "Student Lot A", violationType: "Expired Permit", date: "2026-07-25 09:00 AM", reportedBy: "Automated LPR Camera #1", fineAmount: "$45", status: "Resolved", notes: "Expired tag prior to renewal." }
];

export const initialVisitors = [
  { id: "VIS-2026-041", visitorName: "Robert Smith", hostEmployee: "Dr. Emily Carter", purpose: "Curriculum Advisory Meeting", vehicleNumber: "NVU-4587", parkingZone: "Visitor Lot C", arrivalTime: "10:30 AM", departureTime: "02:30 PM", status: "Active" },
  { id: "VIS-2026-042", visitorName: "Prof. Kenneth Clark", hostEmployee: "Dr. Aris Thorne", purpose: "Guest Lecture Series", vehicleNumber: "CA-9932", parkingZone: "Visitor Lot C", arrivalTime: "09:00 AM", departureTime: "04:00 PM", status: "Active" },
  { id: "VIS-2026-043", visitorName: "Amanda Vance", hostEmployee: "Dean Mark Williams", purpose: "University Endowment Forum", vehicleNumber: "IL-1049", parkingZone: "North Parking Garage", arrivalTime: "11:00 AM", departureTime: "03:00 PM", status: "Active" },
  { id: "VIS-2026-044", visitorName: "Gregory House", hostEmployee: "Medical School Admin", purpose: "Clinical Research Audit", vehicleNumber: "NJ-8812", parkingZone: "Visitor Lot C", arrivalTime: "08:15 AM", departureTime: "01:15 PM", status: "Checked Out" },
  { id: "VIS-2026-045", visitorName: "Patricia Highsmith", hostEmployee: "Library Director", purpose: "Archive Rare Manuscripts Inspection", vehicleNumber: "MA-7740", parkingZone: "Visitor Lot C", arrivalTime: "01:30 PM", departureTime: "05:30 PM", status: "Expected" },
  { id: "VIS-2026-046", visitorName: "Thomas Alva", hostEmployee: "Engineering Dept Chair", purpose: "Solar Lab Equipment Demo", vehicleNumber: "OH-3319", parkingZone: "South Parking Garage", arrivalTime: "02:00 PM", departureTime: "06:00 PM", status: "Expected" },
  { id: "VIS-2026-047", visitorName: "Diana Prince", hostEmployee: "Athletic Director", purpose: "Intercollegiate Tournament Logistics", vehicleNumber: "DC-0001", parkingZone: "Visitor Lot C", arrivalTime: "09:45 AM", departureTime: "12:45 PM", status: "Expired" },
  { id: "VIS-2026-048", visitorName: "Bruce Wayne", hostEmployee: "President's Office", purpose: "Philanthropy & Tech Center Expansion", vehicleNumber: "GTH-100", parkingZone: "Faculty Lot B (VIP)", arrivalTime: "10:00 AM", departureTime: "03:00 PM", status: "Active" },
  { id: "VIS-2026-049", visitorName: "Claire Underwood", hostEmployee: "Political Science Dept", purpose: "Keynote Address", vehicleNumber: "VA-5002", parkingZone: "Visitor Lot C", arrivalTime: "03:00 PM", departureTime: "07:30 PM", status: "Expected" },
  { id: "VIS-2026-050", visitorName: "Arthur Pendelton", hostEmployee: "Human Resources", purpose: "Senior Faculty Interview", vehicleNumber: "PA-4491", parkingZone: "Visitor Lot C", arrivalTime: "10:00 AM", departureTime: "02:00 PM", status: "Checked Out" }
];

export const initialServiceAccess = [
  { id: "SVC-2026-001", company: "Apex Elevators Inc.", driver: "Gary Cole", vehicleNumber: "APX-8821", category: "Maintenance", accessType: "Emergency & Routine Maintenance", authorizedZone: "North & South Garages", validFrom: "2026-08-01", validUntil: "2026-08-31", status: "Authorized" },
  { id: "SVC-2026-002", company: "BioHazard Logistics LLC", driver: "Raymond Stantz", vehicleNumber: "HAZ-104", category: "Emergency", accessType: "Hazardous Waste Retrieval", authorizedZone: "Service & Loading Zone", validFrom: "2026-08-09", validUntil: "2026-08-11", status: "Authorized" },
  { id: "SVC-2026-003", company: "FedEx Freight Express", driver: "Walter White", vehicleNumber: "FDX-9942", category: "Delivery", accessType: "Campus Central Mail Delivery", authorizedZone: "Service & Loading Zone", validFrom: "2026-01-01", validUntil: "2026-12-31", status: "Authorized" },
  { id: "SVC-2026-004", company: "Cascade HVAC Services", driver: "Jesse Pinkman", vehicleNumber: "HVAC-302", category: "Contractor", accessType: "Chiller Plant Overhaul", authorizedZone: "Service & Loading Zone", validFrom: "2026-08-05", validUntil: "2026-08-20", status: "Authorized" },
  { id: "SVC-2026-005", company: "City Power & Light", driver: "Hank Schrader", vehicleNumber: "CPL-771", category: "Utility", accessType: "Substation Transformer Audit", authorizedZone: "All Zones (Utility Pass)", validFrom: "2026-08-08", validUntil: "2026-08-15", status: "Authorized" },
  { id: "SVC-2026-006", company: "Sentinel Cyber & Physical Security", driver: "Kim Wexler", vehicleNumber: "SEC-009", category: "Security", accessType: "CCTV & Barrier Gate System Maintenance", authorizedZone: "All Zones", validFrom: "2026-06-01", validUntil: "2027-05-31", status: "Authorized" },
  { id: "SVC-2026-007", company: "GreenLeaf Grounds Management", driver: "Ignacio Varga", vehicleNumber: "GLF-441", category: "Maintenance", accessType: "Campus Landscaping & Tree Pruning", authorizedZone: "Student Lot A & Faculty Lot B", validFrom: "2026-08-01", validUntil: "2026-08-31", status: "Authorized" },
  { id: "SVC-2026-008", company: "Metro Fire Protection Systems", driver: "Gustavo Fring", vehicleNumber: "MFR-112", category: "Emergency", accessType: "Fire Alarm Inspection", authorizedZone: "All Garages & Lots", validFrom: "2026-08-02", validUntil: "2026-08-16", status: "Authorized" },
  { id: "SVC-2026-009", company: "Tri-State Catering Services", driver: "Saul Goodman", vehicleNumber: "CAT-505", category: "Delivery", accessType: "Presidential Gala Delivery", authorizedZone: "Faculty Lot B", validFrom: "2026-08-08", validUntil: "2026-08-09", status: "Expired" },
  { id: "SVC-2026-010", company: "Atlas Commercial Roofing", driver: "Lalo Salamanca", vehicleNumber: "ATL-909", category: "Contractor", accessType: "Library Roof Repair", authorizedZone: "Service & Loading Zone", validFrom: "2026-07-01", validUntil: "2026-08-05", status: "Revoked" }
];

export const initialUsers = [
  { id: "USR-001", name: "Alex Morgan", email: "a.morgan@nvu.edu", userType: "Administrator", department: "Administration / IT Services", permit: "PRM-ADM-001", status: "Active", lastActivity: "2 minutes ago" },
  { id: "USR-002", name: "David Ross", email: "d.ross@nvu.edu", userType: "Auditor (Read-Only)", department: "External Compliance & Audit", permit: "N/A (Auditor)", status: "Active", lastActivity: "Just now" },
  { id: "USR-003", name: "Sarah Jenkins", email: "s.jenkins@nvu.edu", userType: "Student", department: "Student Council & Senate", permit: "PRM-2026-088", status: "Active", lastActivity: "5 minutes ago" },
  { id: "USR-004", name: "Dr. Emily Carter", email: "e.carter@nvu.edu", userType: "Faculty", department: "Business Administration", permit: "PRM-2026-002", status: "Active", lastActivity: "1 hour ago" },
  { id: "USR-004", name: "Marcus Vance", email: "m.vance@nvu.edu", userType: "Staff", department: "Engineering", permit: "PRM-2026-003", status: "Active", lastActivity: "3 hours ago" },
  { id: "USR-005", name: "David Chen", email: "d.chen@nvu.edu", userType: "Student", department: "Law", permit: "PRM-2026-004", status: "Active", lastActivity: "Yesterday" },
  { id: "USR-006", name: "Prof. Robert Thorne", email: "r.thorne@nvu.edu", userType: "Faculty", department: "Marketing", permit: "PRM-2026-005", status: "Active", lastActivity: "4 hours ago" },
  { id: "USR-007", name: "Elena Rostova", email: "e.rostova@nvu.edu", userType: "Student", department: "Finance", permit: "PRM-2026-006", status: "Active", lastActivity: "30 minutes ago" },
  { id: "USR-008", name: "James Miller", email: "j.miller@nvu.edu", userType: "Staff", department: "Human Resources", permit: "PRM-2026-007", status: "Active", lastActivity: "2 days ago" },
  { id: "USR-009", name: "Samantha Hayes", email: "s.hayes@nvu.edu", userType: "Student", department: "Library", permit: "PRM-2026-008", status: "Inactive", lastActivity: "5 days ago" },
  { id: "USR-010", name: "Dr. Aris Thorne", email: "a.thorne@nvu.edu", userType: "Faculty", department: "Student Affairs", permit: "PRM-2026-009", status: "Active", lastActivity: "Just now" },
  { id: "USR-011", name: "Michael Scott", email: "m.scott@nvu.edu", userType: "Staff", department: "Administration", permit: "PRM-2026-010", status: "Active", lastActivity: "10 minutes ago" },
  { id: "USR-012", name: "Jessica Taylor", email: "j.taylor@nvu.edu", userType: "Student", department: "Computer Science", permit: "PRM-2026-011", status: "Active", lastActivity: "5 hours ago" },
  { id: "USR-013", name: "Prof. Alan Grant", email: "a.grant@nvu.edu", userType: "Faculty", department: "Engineering", permit: "PRM-2026-012", status: "Active", lastActivity: "1 day ago" },
  { id: "USR-014", name: "Carlos Gutierrez", email: "c.gutierrez@nvu.edu", userType: "Student", department: "Business Administration", permit: "PRM-2026-013", status: "Active", lastActivity: "45 minutes ago" },
  { id: "USR-015", name: "Rachel Green", email: "r.green@nvu.edu", userType: "Student", department: "Marketing", permit: "PRM-2026-014", status: "Inactive", lastActivity: "3 days ago" },
  { id: "USR-016", name: "Dr. Leonard Hofstadter", email: "l.hofstadter@nvu.edu", userType: "Faculty", department: "Computer Science", permit: "PRM-2026-015", status: "Active", lastActivity: "2 hours ago" },
  { id: "USR-017", name: "Robert Smith", email: "r.smith@guest.com", userType: "Visitor", department: "N/A (External)", permit: "VIS-2026-041", status: "Active", lastActivity: "Current Visitor" },
  { id: "USR-018", name: "Gary Cole", email: "g.cole@apexelevators.com", userType: "Contractor", department: "Facilities Maintenance", permit: "SVC-2026-001", status: "Active", lastActivity: "On Site" },
  { id: "USR-019", name: "Raymond Stantz", email: "r.stantz@biohazard.com", userType: "Contractor", department: "Safety Operations", permit: "SVC-2026-002", status: "Active", lastActivity: "On Site" },
  { id: "USR-020", name: "Officer T. Jenkins", email: "t.jenkins@nvu.edu", userType: "Staff", department: "Campus Security", permit: "PRM-SEC-004", status: "Active", lastActivity: "Just now" },
  { id: "USR-021", name: "Officer M. Rodriguez", email: "m.rodriguez@nvu.edu", userType: "Staff", department: "Campus Security", permit: "PRM-SEC-005", status: "Active", lastActivity: "12 minutes ago" }
];

export const initialNotifications = [
  { id: "NT-001", title: "High Capacity Alert", message: "Student Lot A is 91% occupied. Recommended diversion to North Parking Garage.", category: "Warning", time: "10 mins ago", read: false },
  { id: "NT-002", title: "Permit Expiration", message: "Permit PRM-2026-021 (Prof. Thorne) expires in 7 days.", category: "Information", time: "25 mins ago", read: false },
  { id: "NT-003", title: "Visitor Pass Expired", message: "Visitor pass VIS-2026-031 for G. House has expired.", category: "Information", time: "1 hour ago", read: false },
  { id: "NT-004", title: "Pending Applications", message: "3 new permit applications require administrative review.", category: "Warning", time: "2 hours ago", read: false },
  { id: "NT-005", title: "Capacity Released", message: "North Parking Garage availability has increased by 45 spaces.", category: "Success", time: "3 hours ago", read: true },
  { id: "NT-006", title: "Violation Logged", message: "Unauthorized vehicle NVU-9021 flagged in Student Lot A.", category: "Critical", time: "4 hours ago", read: false },
  { id: "NT-007", title: "Maintenance Gate Operational", message: "South Garage Level 2 barrier gate repaired and operational.", category: "Success", time: "5 hours ago", read: true },
  { id: "NT-008", title: "System Maintenance Notice", message: "Scheduled CPMS database backup tonight at 02:00 AM.", category: "Information", time: "6 hours ago", read: true },
  { id: "NT-009", title: "VIP Visitor Arrival", message: "Visitor pass VIS-2026-048 (B. Wayne) checked in at Main Gate.", category: "Information", time: "7 hours ago", read: true },
  { id: "NT-010", title: "EV Station Clearance", message: "4 EV Chargers freed up at North Parking Garage.", category: "Success", time: "8 hours ago", read: true }
];

export const initialActivities = [
  { id: "ACT-101", time: "10:42 AM", title: "Parking Permit Issued", detail: "Permit PRM-2026-024 issued to Sarah Johnson (Student Lot A).", type: "permit" },
  { id: "ACT-102", time: "10:31 AM", title: "Visitor Pass Registered", detail: "Visitor pass VIS-2026-041 registered for Robert Smith (Host: Dr. E. Carter).", type: "visitor" },
  { id: "ACT-103", time: "10:15 AM", title: "Violation Recorded", detail: "Violation VL-2026-018 (Unauthorized Parking) recorded at Student Lot A.", type: "violation" },
  { id: "ACT-104", time: "09:52 AM", title: "Reservation Confirmed", detail: "Reservation RES-2026-091 confirmed for Alexander Wright at Faculty Lot B.", type: "reservation" },
  { id: "ACT-105", time: "09:30 AM", title: "Capacity Threshold Alert", detail: "Faculty Lot B occupancy exceeded 80% capacity threshold.", type: "warning" },
  { id: "ACT-106", time: "09:10 AM", title: "Service Vehicle Authorized", detail: "Special access SVC-2026-002 granted to BioHazard Logistics LLC.", type: "service" },
  { id: "ACT-107", time: "08:45 AM", title: "Gate Sensor Calibrated", detail: "LPR Camera System #4 online at Faculty Gate B.", type: "system" }
];

export const analyticsData = {
  occupancyTrend: [
    { day: "Mon", Student: 68, Faculty: 72, Visitor: 60, Garage: 55 },
    { day: "Tue", Student: 78, Faculty: 80, Visitor: 70, Garage: 62 },
    { day: "Wed", Student: 85, Faculty: 84, Visitor: 75, Garage: 70 },
    { day: "Thu", Student: 82, Faculty: 81, Visitor: 78, Garage: 68 },
    { day: "Fri", Student: 76.5, Faculty: 78.9, Visitor: 78.7, Garage: 65 },
    { day: "Sat", Student: 35, Faculty: 25, Visitor: 50, Garage: 30 },
    { day: "Sun", Student: 20, Faculty: 15, Visitor: 35, Garage: 20 }
  ],
  occupancyByFacility: [
    { name: "Student Lot A", capacity: 800, occupied: 612, rate: 76.5 },
    { name: "Faculty Lot B", capacity: 350, occupied: 276, rate: 78.9 },
    { name: "Visitor Lot C", capacity: 150, occupied: 118, rate: 78.7 },
    { name: "North Garage", capacity: 600, occupied: 390, rate: 65.0 },
    { name: "South Garage", capacity: 450, occupied: 320, rate: 71.1 },
    { name: "Service Zone", capacity: 100, occupied: 66, rate: 66.0 }
  ],
  userDistribution: [
    { name: "Students", value: 1850, color: "#2563eb" },
    { name: "Faculty", value: 720, color: "#0d9488" },
    { name: "Staff", value: 480, color: "#4f46e5" },
    { name: "Visitors", value: 310, color: "#d97706" },
    { name: "Service & Contractors", value: 124, color: "#e11d48" }
  ],
  reservationsByFacility: [
    { facility: "Student Lot A", count: 48 },
    { facility: "Faculty Lot B", count: 32 },
    { facility: "North Garage", count: 28 },
    { facility: "South Garage", count: 22 },
    { facility: "Visitor Lot C", count: 18 },
    { facility: "Service Zone", count: 8 }
  ],
  dailyVisitorVolume: [
    { time: "07:00 AM", count: 12 },
    { time: "09:00 AM", count: 45 },
    { time: "11:00 AM", count: 94 },
    { time: "01:00 PM", count: 82 },
    { time: "03:00 PM", count: 65 },
    { time: "05:00 PM", count: 30 },
    { time: "07:00 PM", count: 14 }
  ],
  permitStatusSummary: [
    { status: "Active", count: 3284, fill: "#16a34a" },
    { status: "Expired", count: 142, fill: "#dc2626" },
    { status: "Pending", count: 18, fill: "#d97706" },
    { status: "Suspended", count: 12, fill: "#6b7280" }
  ]
};
