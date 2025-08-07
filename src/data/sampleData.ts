import { MSME, LocalChampion, Order, Tender, Roadshow, PlatformMetrics, Invoice, BusinessTool } from '@/types';

export const sampleMSMEs: MSME[] = [
  {
    id: "msme-001",
    name: "AutoParts Express",
    ownerName: "Rajesh Kumar",
    email: "rajesh@autopartsexpress.com",
    phone: "+91-9876543210",
    whatsapp: "+91-9876543210",
    gstin: "07AAACR5055K1Z5",
    sector: "Automotive",
    industry: "Auto Components",
    location: {
      address: "Plot 45, Mayapuri Industrial Area",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110064",
      cluster: "Mayapuri"
    },
    businessType: "Manufacturer",
    yearEstablished: 2015,
    employeeCount: 25,
    annualTurnover: 15000000,
    registrationDate: "2024-01-15",
    lastLogin: "2024-08-07",
    isActive: true,
    onboardingSource: "Workshop",
    localChampion: "champion-001",
    verificationStatus: "Verified",
    greenCredits: 150,
    subscriptionPlan: "Premium",
    subscriptionExpiry: "2025-01-15"
  },
  {
    id: "msme-002",
    name: "Textile Solutions India",
    ownerName: "Priya Sharma",
    email: "priya@textilesolutions.com",
    phone: "+91-9876543211",
    whatsapp: "+91-9876543211",
    gstin: "07BBBCS6066L2A6",
    sector: "Textile",
    industry: "Garments",
    location: {
      address: "B-12, Okhla Industrial Estate",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110020",
      cluster: "Okhla"
    },
    businessType: "Exporter",
    yearEstablished: 2018,
    employeeCount: 45,
    annualTurnover: 25000000,
    registrationDate: "2024-02-20",
    lastLogin: "2024-08-06",
    isActive: true,
    onboardingSource: "Roadshow",
    localChampion: "champion-002",
    verificationStatus: "Verified",
    greenCredits: 200,
    subscriptionPlan: "Basic",
    subscriptionExpiry: "2024-12-20"
  },
  {
    id: "msme-003",
    name: "Digital Marketing Pro",
    ownerName: "Amit Singh",
    email: "amit@digitalmarketingpro.com",
    phone: "+91-9876543212",
    whatsapp: "+91-9876543212",
    gstin: "07CCCDT7077M3B7",
    sector: "Services",
    industry: "Digital Marketing",
    location: {
      address: "Office 301, Cyber City",
      city: "Gurgaon",
      state: "Haryana",
      pincode: "122002",
      cluster: "Cyber City"
    },
    businessType: "Service Provider",
    yearEstablished: 2020,
    employeeCount: 12,
    annualTurnover: 8000000,
    registrationDate: "2024-03-10",
    lastLogin: "2024-08-07",
    isActive: true,
    onboardingSource: "WhatsApp",
    verificationStatus: "Verified",
    greenCredits: 75,
    subscriptionPlan: "Free",
    subscriptionExpiry: "2024-09-10"
  }
];

export const sampleLocalChampions: LocalChampion[] = [
  {
    id: "champion-001",
    name: "Suresh Gupta",
    businessName: "Mayapuri Auto Hub",
    sector: "Automotive",
    location: "Mayapuri, Delhi",
    experience: 20,
    email: "suresh@mayapuriautohub.com",
    phone: "+91-9876543220",
    mentorshipCount: 25,
    workshopsHosted: 8,
    successStories: 15,
    rating: 4.8,
    joinDate: "2024-01-01",
    isActive: true,
    specializations: ["Auto Components", "Export", "Quality Certification"]
  },
  {
    id: "champion-002",
    name: "Meera Jain",
    businessName: "Okhla Textile Exports",
    sector: "Textile",
    location: "Okhla, Delhi",
    experience: 15,
    email: "meera@okhlatextiles.com",
    phone: "+91-9876543221",
    mentorshipCount: 30,
    workshopsHosted: 12,
    successStories: 20,
    rating: 4.9,
    joinDate: "2024-01-01",
    isActive: true,
    specializations: ["Garment Export", "Sustainable Fashion", "Digital Marketing"]
  }
];

export const sampleOrders: Order[] = [
  {
    id: "order-001",
    buyerId: "buyer-001",
    title: "Brake Pads for Commercial Vehicles",
    description: "Need high-quality brake pads for heavy commercial vehicles. Quantity: 500 units. Must meet safety standards.",
    category: "Automotive",
    quantity: 500,
    budget: 750000,
    deadline: "2024-09-15",
    status: "Open",
    bids: [],
    createdDate: "2024-08-01",
    location: "Delhi NCR"
  },
  {
    id: "order-002",
    buyerId: "buyer-002",
    title: "Cotton T-Shirts for Export",
    description: "Bulk order for 100% cotton t-shirts. Various sizes. Export quality required.",
    category: "Textile",
    quantity: 10000,
    budget: 2500000,
    deadline: "2024-10-30",
    status: "In Progress",
    bids: [],
    createdDate: "2024-07-20",
    location: "Mumbai"
  }
];

export const sampleTenders: Tender[] = [
  {
    id: "tender-001",
    title: "Supply of Auto Components for Government Fleet",
    organization: "Delhi Transport Corporation",
    category: "Automotive",
    value: 15000000,
    deadline: "2024-09-30",
    description: "Tender for supply of various auto components for DTC bus fleet maintenance",
    location: "Delhi",
    eligibility: ["MSME Registration", "ISO 9001", "3+ years experience"],
    source: "Government e-Marketplace",
    url: "https://gem.gov.in/tender/12345",
    publishedDate: "2024-08-01",
    isGovernment: true
  },
  {
    id: "tender-002",
    title: "Textile Supply for Uniform Manufacturing",
    organization: "Indian Railways",
    category: "Textile",
    value: 25000000,
    deadline: "2024-10-15",
    description: "Supply of high-quality textile materials for railway uniform manufacturing",
    location: "Multiple Locations",
    eligibility: ["MSME Registration", "BIS Certification", "5+ years experience"],
    source: "IREPS",
    url: "https://ireps.gov.in/tender/67890",
    publishedDate: "2024-07-25",
    isGovernment: true
  }
];

export const sampleRoadshows: Roadshow[] = [
  {
    id: "roadshow-001",
    title: "Mayapuri Auto Cluster Digital Transformation",
    location: {
      area: "Mayapuri Industrial Area",
      address: "Main Market, Mayapuri",
      coordinates: { lat: 28.6392, lng: 77.1495 }
    },
    date: "2024-08-15",
    duration: 6,
    targetAudience: ["Auto Component Manufacturers", "Small Traders"],
    status: "Completed",
    teamMembers: ["Rahul Kumar", "Priya Singh", "Tech Support Team"],
    expectedAttendees: 50,
    actualAttendees: 42,
    signUps: 35,
    onboardedMSMEs: 28,
    feedback: {
      rating: 4.5,
      comments: [
        "Very informative session",
        "Easy onboarding process",
        "Need more such initiatives"
      ]
    },
    equipment: ["Tablets", "Banners", "Mobile Internet"],
    budget: 25000,
    expenses: 23500
  },
  {
    id: "roadshow-002",
    title: "Okhla Textile Cluster Outreach",
    location: {
      area: "Okhla Industrial Estate",
      address: "Phase 1, Okhla",
      coordinates: { lat: 28.5355, lng: 77.2732 }
    },
    date: "2024-08-20",
    duration: 8,
    targetAudience: ["Garment Manufacturers", "Textile Exporters"],
    status: "Planned",
    teamMembers: ["Anjali Patel", "Suresh Kumar", "Digital Team"],
    expectedAttendees: 60,
    actualAttendees: 0,
    signUps: 0,
    onboardedMSMEs: 0,
    feedback: {
      rating: 0,
      comments: []
    },
    equipment: ["Laptops", "Demo Setup", "Registration Kiosk"],
    budget: 30000,
    expenses: 0
  }
];

export const sampleInvoices: Invoice[] = [
  {
    id: "inv-001",
    msmeId: "msme-001",
    buyerId: "buyer-001",
    invoiceNumber: "AP/2024/001",
    amount: 125000,
    issueDate: "2024-07-15",
    dueDate: "2024-08-14",
    status: "Discounted",
    discountingStatus: "Funded",
    discountRate: 12,
    advanceAmount: 100000,
    description: "Brake pad supply for July batch",
    attachments: ["invoice.pdf", "delivery_note.pdf"]
  },
  {
    id: "inv-002",
    msmeId: "msme-002",
    buyerId: "buyer-002",
    invoiceNumber: "TSI/2024/045",
    amount: 250000,
    issueDate: "2024-08-01",
    dueDate: "2024-08-31",
    status: "Sent",
    discountingStatus: "Available",
    description: "Cotton t-shirt supply - Batch 1",
    attachments: ["invoice.pdf"]
  }
];

export const sampleBusinessTools: BusinessTool[] = [
  {
    id: "tool-001",
    name: "Zoho CRM",
    category: "CRM",
    provider: "Zoho Corporation",
    description: "Complete customer relationship management solution for small businesses",
    features: ["Contact Management", "Sales Pipeline", "Email Integration", "Mobile App"],
    pricing: { free: true, basic: 840, premium: 1680 },
    integrationComplexity: "Easy",
    freeTrialDays: 15,
    rating: 4.3,
    userCount: 2500,
    whatsappIntegration: true
  },
  {
    id: "tool-002",
    name: "QuickBooks",
    category: "Accounting",
    provider: "Intuit",
    description: "Comprehensive accounting software for small and medium businesses",
    features: ["Invoicing", "Expense Tracking", "Tax Preparation", "Financial Reports"],
    pricing: { free: false, basic: 1500, premium: 3000 },
    integrationComplexity: "Medium",
    freeTrialDays: 30,
    rating: 4.5,
    userCount: 1800,
    whatsappIntegration: false
  }
];

export const platformMetrics: PlatformMetrics = {
  totalMSMEs: 1250,
  activeMSMEs: 985,
  newSignUps: 45,
  totalInvoicesProcessed: 3420,
  totalAmountFinanced: 125000000,
  averageProcessingTime: 2.5,
  totalOrders: 890,
  successfulMatches: 670,
  tenderAlertsSet: 450,
  roadshowsCompleted: 8,
  workshopsCompleted: 25,
  localChampions: 12,
  greenCreditsAwarded: 2850,
  businessToolsIntegrated: 350,
  whatsappInteractions: 15600,
  customerSatisfactionScore: 4.6,
  platformUptime: 99.8
};
