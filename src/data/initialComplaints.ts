import { Complaint } from '../types';

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'PM-2026-1042',
    citizenName: 'Ramesh Varma',
    phone: '9848012345',
    email: 'ramesh.v@gmail.com',
    issueLocation: 'Anna Canteen Center 4, Gandhi Nagar Circle, Vijayawada',
    department: 'Civil Supplies & Anna Canteen Welfare Board',
    category: 'Anna Canteen',
    complaintType: 'Food Quality',
    title: 'Poor Quality Rice Served in Afternoon Meal',
    description: 'The rice provided in today afternoon meal at Anna Canteen Gandhi Nagar center was undercooked and water quality at drinking counter was unhygienic.',
    priority: 'High',
    status: 'Assigned to Officer',
    createdAt: '2026-07-24T10:30:00Z',
    updatedAt: '2026-07-24T14:15:00Z',
    evidence: {
      images: [
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
      ],
      videos: [],
      voiceUrl: '',
      voiceDurationSec: 12
    },
    assignedOfficer: {
      name: 'K. Srinivasa Rao',
      designation: 'Food Safety Officer',
      phone: '9440198765',
      department: 'Anna Canteen Welfare Board'
    },
    isAnonymous: false,
    gpsCoords: {
      lat: 16.5062,
      lng: 80.6480,
      address: 'Gandhi Nagar Circle, Vijayawada, AP'
    },
    aiAnalysis: {
      suggestedCategory: 'Food Quality',
      suggestedDepartment: 'Anna Canteen Welfare Board',
      summary: 'Citizen reports undercooked food grains and drinking water cleanliness issue at Gandhi Nagar Anna Canteen.',
      priority: 'High',
      confidenceScore: 96,
      detectedIssues: ['Food Quality Risk', 'Water Hygiene Deficit'],
      translations: {
        en: 'Undercooked rice and unhygienic drinking water reported at Anna Canteen Gandhi Nagar.',
        te: 'గాంధీనగర్ అన్న క్యాంటీన్‌లో ఉడకని అన్నం మరియు పరిశుభ్రత లేని తాగునీరు గురించి ఫిర్యాదు.',
        hi: 'अन्ना कैंटीन गांधी नगर में अधपका चावल और अस्वच्छ पेयजल की शिकायत।'
      }
    }
  },
  {
    id: 'PM-2026-1088',
    citizenName: 'Priya Sharma',
    phone: '9876543210',
    email: 'priya.sharma@yahoo.com',
    issueLocation: 'Sector 7 Main Road near MG Hospital, Visakhapatnam',
    department: 'Municipal Administration & Urban Development',
    category: 'Municipality',
    complaintType: 'Road Damage',
    title: 'Severe Deep Pothole Blocking Hospital Emergency Lane',
    description: 'A 2-foot deep road cave-in and pothole has formed right in front of the emergency ward entrance causing severe traffic blockage and risk to ambulances.',
    priority: 'Critical',
    status: 'Work Started',
    createdAt: '2026-07-23T08:15:00Z',
    updatedAt: '2026-07-25T01:00:00Z',
    evidence: {
      images: [
        'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80'
      ],
      videos: [],
      voiceUrl: ''
    },
    assignedOfficer: {
      name: 'M. Anand Kumar',
      designation: 'Executive Engineer (PWD Roads)',
      phone: '9849112233',
      department: 'Municipal Corporation'
    },
    isAnonymous: false,
    gpsCoords: {
      lat: 17.6868,
      lng: 83.2185,
      address: 'MG Hospital Gate, Visakhapatnam'
    },
    aiAnalysis: {
      suggestedCategory: 'Road Damage',
      suggestedDepartment: 'Public Works Department (PWD)',
      summary: 'Critical road cave-in and pothole creating immediate ambulance hazard near hospital gate.',
      priority: 'Critical',
      confidenceScore: 98,
      detectedIssues: ['Ambulance Obstruction', 'Monsoon Cave-In', 'Public Safety Hazard'],
      translations: {
        en: 'Emergency lane blocked by deep road pothole near hospital gate.',
        te: 'ఆసుపత్రి అత్యవసర మార్గంలో ప్రమాదకరమైన గుంత ఏర్పడి ట్రాఫిక్ నిలిచిపోయింది.',
        hi: 'अस्पताल के मुख्य द्वार पर गहरा गड्ढा बनने से एम्बुलेंस मार्ग बाधित।'
      }
    }
  },
  {
    id: 'PM-2026-1120',
    citizenName: 'Suresh Naidu',
    phone: '9123456789',
    email: 'suresh.naidu@gmail.com',
    issueLocation: 'ZPHS High School Campus, Guntur Rural',
    department: 'Department of School Education',
    category: 'School',
    complaintType: 'Mid-Day Meal',
    title: 'Irregular Supply & Poor Quality Mid-Day Meal',
    description: 'Mid-Day Meal served to 180 primary students lacked proper nutrition and clean drinking water pipeline was broken for 3 days.',
    priority: 'High',
    status: 'Resolved',
    createdAt: '2026-07-20T09:00:00Z',
    updatedAt: '2026-07-22T16:30:00Z',
    evidence: {
      images: [
        'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80'
      ],
      videos: [],
      voiceUrl: ''
    },
    assignedOfficer: {
      name: 'Dr. S. Lakshmi',
      designation: 'District Educational Officer (DEO)',
      phone: '9440987123',
      department: 'School Education'
    },
    isAnonymous: false,
    gpsCoords: {
      lat: 16.3067,
      lng: 80.4365,
      address: 'ZPHS Campus, Guntur'
    },
    aiAnalysis: {
      suggestedCategory: 'Mid-Day Meal',
      suggestedDepartment: 'Department of School Education',
      summary: 'Student welfare grievance regarding nutrition quality and school drinking water pipe leak.',
      priority: 'High',
      confidenceScore: 95,
      detectedIssues: ['Nutrition Standards', 'Water Pipeline Damage'],
      translations: {
        en: 'School mid-day meal quality issue and water tap breakdown resolved.',
        te: 'పాఠశాల మధ్యాహ్న భోజన నాణ్యత మరియు తాగునీటి కుళాయి మరమ్మత్తు పూర్తయింది.',
        hi: 'स्कूल मध्याह्न भोजन गुणवत्ता और पेयजल नल मरम्मत पूर्ण।'
      }
    },
    feedback: {
      rating: 5,
      comment: 'DEO Officer visited the school premises within 24 hours, replaced meal vendor, and repaired drinking water RO unit!',
      satisfied: true,
      officerRating: 5,
      submittedAt: '2026-07-22T18:00:00Z'
    },
    resolutionNote: 'Inspected school canteen kitchen, issued warning to catering vendor, and installed new 500L RO drinking water plant.',
    resolutionPhotoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
  }
];

export const initialComplaints = INITIAL_COMPLAINTS;
