// Core data models for the MSME Digital Platform

export interface MSME {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  whatsapp: string;
  gstin: string;
  sector: string;
  industry: string;
  location: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    cluster: string; // e.g., "Mayapuri", "Okhla"
  };
  businessType: 'Manufacturer' | 'Trader' | 'Service Provider' | 'Exporter';
  yearEstablished: number;
  employeeCount: number;
  annualTurnover: number;
  registrationDate: string;
  lastLogin: string;
  isActive: boolean;
  onboardingSource: 'Workshop' | 'Roadshow' | 'WhatsApp' | 'Referral' | 'Website';
  localChampion?: string;
  verificationStatus: 'Pending' | 'Verified' | 'Rejected';
  greenCredits: number;
  subscriptionPlan: 'Free' | 'Basic' | 'Premium';
  subscriptionExpiry: string;
}

export interface Invoice {
  id: string;
  msmeId: string;
  buyerId: string;
  invoiceNumber: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Discounted';
  discountingStatus?: 'Available' | 'Applied' | 'Approved' | 'Funded';
  discountRate?: number;
  advanceAmount?: number;
  description: string;
  attachments: string[];
}

export interface BuyerSupplier {
  id: string;
  name: string;
  type: 'Buyer' | 'Supplier';
  email: string;
  phone: string;
  location: string;
  industry: string;
  verificationStatus: 'Pending' | 'Verified';
  rating: number;
  totalOrders: number;
  registrationDate: string;
}

export interface Order {
  id: string;
  buyerId: string;
  supplierId?: string;
  title: string;
  description: string;
  category: string;
  quantity: number;
  budget: number;
  deadline: string;
  status: 'Open' | 'In Progress' | 'Completed' | 'Cancelled';
  bids: Bid[];
  createdDate: string;
  location: string;
}

export interface Bid {
  id: string;
  supplierId: string;
  orderId: string;
  amount: number;
  deliveryTime: number; // in days
  proposal: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
  submittedDate: string;
}

export interface Tender {
  id: string;
  title: string;
  organization: string;
  category: string;
  value: number;
  deadline: string;
  description: string;
  location: string;
  eligibility: string[];
  source: string;
  url: string;
  publishedDate: string;
  isGovernment: boolean;
}

export interface TenderAlert {
  id: string;
  msmeId: string;
  keywords: string[];
  categories: string[];
  maxValue?: number;
  minValue?: number;
  locations: string[];
  isActive: boolean;
  createdDate: string;
}

export interface Roadshow {
  id: string;
  title: string;
  location: {
    area: string;
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  date: string;
  duration: number; // in hours
  targetAudience: string[];
  status: 'Planned' | 'Ongoing' | 'Completed' | 'Cancelled';
  teamMembers: string[];
  expectedAttendees: number;
  actualAttendees: number;
  signUps: number;
  onboardedMSMEs: number;
  feedback: {
    rating: number;
    comments: string[];
  };
  equipment: string[];
  budget: number;
  expenses: number;
}

export interface LocalChampion {
  id: string;
  name: string;
  businessName: string;
  sector: string;
  location: string;
  experience: number;
  email: string;
  phone: string;
  mentorshipCount: number;
  workshopsHosted: number;
  successStories: number;
  rating: number;
  joinDate: string;
  isActive: boolean;
  specializations: string[];
}

export interface WorkshopSession {
  id: string;
  championId: string;
  title: string;
  date: string;
  location: string;
  maxAttendees: number;
  registeredAttendees: number;
  actualAttendees: number;
  status: 'Scheduled' | 'Ongoing' | 'Completed' | 'Cancelled';
  agenda: string[];
  feedback: {
    rating: number;
    comments: string[];
  };
  onboardedMSMEs: number;
}

export interface BusinessTool {
  id: string;
  name: string;
  category: 'CRM' | 'ERP' | 'Accounting' | 'Inventory' | 'Marketing' | 'HR';
  provider: string;
  description: string;
  features: string[];
  pricing: {
    free: boolean;
    basic: number;
    premium: number;
  };
  integrationComplexity: 'Easy' | 'Medium' | 'Complex';
  freeTrialDays: number;
  rating: number;
  userCount: number;
  whatsappIntegration: boolean;
}

export interface GreenCredit {
  id: string;
  msmeId: string;
  type: 'Solar Installation' | 'Waste Reduction' | 'Energy Efficiency' | 'Recycling' | 'Green Certification';
  points: number;
  description: string;
  evidenceUrl: string;
  verificationStatus: 'Pending' | 'Verified' | 'Rejected';
  awardedDate: string;
  expiryDate: string;
  redeemed: boolean;
  redeemedAmount?: number;
  redeemedDate?: string;
}

export interface PlatformMetrics {
  totalMSMEs: number;
  activeMSMEs: number;
  newSignUps: number;
  totalInvoicesProcessed: number;
  totalAmountFinanced: number;
  averageProcessingTime: number;
  totalOrders: number;
  successfulMatches: number;
  tenderAlertsSet: number;
  roadshowsCompleted: number;
  workshopsCompleted: number;
  localChampions: number;
  greenCreditsAwarded: number;
  businessToolsIntegrated: number;
  whatsappInteractions: number;
  customerSatisfactionScore: number;
  platformUptime: number;
}

export interface WhatsAppMessage {
  id: string;
  msmeId: string;
  type: 'Welcome' | 'Onboarding' | 'Invoice Alert' | 'Tender Alert' | 'Reminder' | 'Support';
  content: string;
  status: 'Sent' | 'Delivered' | 'Read' | 'Failed';
  timestamp: string;
  responseRequired: boolean;
  response?: string;
  responseTimestamp?: string;
}

export interface SupportTicket {
  id: string;
  msmeId: string;
  type: 'Technical' | 'Financial' | 'General' | 'Feedback';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  title: string;
  description: string;
  attachments: string[];
  createdDate: string;
  assignedTo?: string;
  resolution?: string;
  resolvedDate?: string;
  satisfactionRating?: number;
}
