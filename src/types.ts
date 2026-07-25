export type Language = 'en' | 'te' | 'hi';

export type PriorityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type ComplaintStatus =
  | 'Registered'
  | 'Under Review'
  | 'Assigned to Officer'
  | 'Work Started'
  | 'Resolved'
  | 'Feedback Received';

export interface Evidence {
  images: string[];
  videos: string[];
  voiceUrl?: string;
  voiceDurationSec?: number;
}

export interface AIAnalysis {
  suggestedCategory: string;
  suggestedDepartment: string;
  summary: string;
  priority: PriorityLevel;
  confidenceScore: number;
  detectedIssues: string[];
  translations: {
    en: string;
    te: string;
    hi: string;
  };
  aiSource?: string;
}

export interface Feedback {
  rating: number; // 1 to 5 stars
  comment: string;
  satisfied: boolean;
  officerRating: number; // 1 to 5 stars
  submittedAt: string;
}

export interface Complaint {
  id: string; // e.g. PM-2026-8942
  citizenName: string;
  phone: string;
  email: string;
  issueLocation: string;
  department: string;
  category: string;
  complaintType: string; // e.g. Food Quality, Pothole, Road Damage
  title: string;
  description: string;
  priority: PriorityLevel;
  status: ComplaintStatus;
  createdAt: string;
  updatedAt: string;
  evidence: Evidence;
  assignedOfficer?: {
    name: string;
    designation: string;
    phone: string;
    department: string;
  };
  isAnonymous: boolean;
  gpsCoords?: {
    lat: number;
    lng: number;
    address?: string;
  };
  aiAnalysis?: AIAnalysis;
  feedback?: Feedback;
  resolutionNote?: string;
  resolutionPhotoUrl?: string;
}

export interface SectorCategory {
  id: string;
  name: string;
  iconName: string;
  emoji: string;
  description: string;
  department: string;
  sla: string;
  activeCount: number;
  resolvedCount: number;
  main4Complaints: string[]; // Major 4 complaints + "Others"
  allComplaints: string[];
  color: string;
  bgGradient: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  role: 'citizen' | 'admin' | 'officer';
  department?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  complaintId?: string;
  type: 'info' | 'success' | 'warning';
}
