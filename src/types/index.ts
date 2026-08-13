export type UserRole = 
  | 'super_admin'
  | 'admin'
  | 'doctor'
  | 'nurse'
  | 'receptionist'
  | 'lab_staff'
  | 'pharmacist'
  | 'patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  title: string;
  department?: string;
  hospital: string;
}

export type TriageLevel = 'Critical' | 'High' | 'Medium' | 'Stable';

export interface Patient {
  id: string;
  patientId: string; // e.g. PT-2026-001284
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  phone: string;
  email: string;
  aadhaar: string;
  address: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  allergies: string[];
  lastVisit: string;
  status: 'Active' | 'Admitted' | 'Discharged' | 'Emergency' | 'Follow-up';
  registrationDate: string;
  vitals?: Vitals;
}

export interface Vitals {
  bloodPressure: string;
  heartRate: number; // bpm
  temperature: number; // °F
  spO2: number; // %
  respiratoryRate: number;
  weight: number; // kg
  height: number; // cm
  recordedAt: string;
}

export interface Doctor {
  id: string;
  doctorId: string;
  name: string;
  specialization: string;
  department: string;
  registrationNumber: string;
  experienceYears: number;
  availabilityStatus: 'Available' | 'In Consultation' | 'On Leave' | 'Off Duty';
  patientsTodayCount: number;
  rating: number;
  avatar: string;
  opdRoom: string;
}

export type AppointmentStatus = 
  | 'Scheduled'
  | 'Confirmed'
  | 'Checked In'
  | 'In Consultation'
  | 'Completed'
  | 'Cancelled'
  | 'No Show';

export interface Appointment {
  id: string;
  appointmentId: string; // AP-2026-01942
  tokenNo: string; // C-024
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  type: 'New Consultation' | 'Follow-up' | 'Diagnostic' | 'Procedure';
  status: AppointmentStatus;
  reason: string;
  paymentType: 'Cash' | 'Card' | 'UPI' | 'Insurance';
  arrivalTime?: string;
  notes?: string;
}

export interface Consultation {
  id: string;
  consultationId: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  chiefComplaint: string;
  history: string;
  clinicalObservations: string;
  assessment: string;
  diagnosis: string;
  treatmentPlan: string;
  doctorNotes: string;
  followUpDate?: string;
  vitals: Vitals;
  prescriptionId?: string;
  labOrderIds?: string[];
}

export interface Medication {
  medicineName: string;
  dosage: string; // e.g. 500 mg
  frequency: string; // e.g. 1-0-1
  duration: string; // e.g. 3 days
  route: string; // e.g. Oral
  instructions: string; // e.g. After food
}

export interface Prescription {
  id: string;
  prescriptionId: string; // RX-2026-01822
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  medications: Medication[];
  notes?: string;
  dispensedStatus: 'Pending' | 'Partially Dispensed' | 'Dispensed';
}

export type LabStatus = 'Ordered' | 'Sample Pending' | 'Collected' | 'Processing' | 'Completed' | 'Verified';

export interface LabResultItem {
  parameter: string;
  result: string;
  referenceRange: string;
  unit: string;
  status: 'Normal' | 'High' | 'Low' | 'Critical';
}

export interface LabOrder {
  id: string;
  orderId: string; // LAB-2026-4821
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  testName: string; // e.g. Complete Blood Count
  department: string;
  priority: 'Routine' | 'Urgent' | 'Stat';
  sampleType: string;
  status: LabStatus;
  orderedAt: string;
  collectedAt?: string;
  completedAt?: string;
  results?: LabResultItem[];
  technicianNotes?: string;
  verifiedBy?: string;
}

export interface MedicineInventory {
  id: string;
  name: string;
  category: string;
  batchNo: string;
  stock: number;
  reorderLevel: number;
  expiryDate: string;
  pricePerUnit: number;
  supplier: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Expiring Soon';
}

export type BedStatus = 'Available' | 'Occupied' | 'Reserved' | 'Cleaning' | 'Maintenance';

export interface Bed {
  id: string;
  bedCode: string; // A-102
  building: string;
  floor: string;
  department: string;
  ward: string;
  room: string;
  status: BedStatus;
  occupiedByPatientId?: string;
  occupiedByPatientName?: string;
  assignedDoctorName?: string;
  admissionDate?: string;
  expectedDischarge?: string;
}

export interface Admission {
  id: string;
  admissionId: string; // ADM-2026-0091
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  admissionType: 'Emergency' | 'Elective' | 'Transfer';
  reason: string;
  ward: string;
  bedCode: string;
  admissionDate: string;
  expectedDischargeDate: string;
  actualDischargeDate?: string;
  status: 'Admitted' | 'Discharge Pending' | 'Discharged';
  clearances: {
    doctor: boolean;
    nursing: boolean;
    pharmacy: boolean;
    lab: boolean;
    billing: boolean;
    insurance: boolean;
  };
}

export interface EmergencyCase {
  id: string;
  caseId: string; // EMG-2026-042
  patientId?: string;
  patientName: string;
  age: number;
  gender: string;
  severity: TriageLevel;
  department: string;
  assignedDoctorName: string;
  arrivalTime: string;
  bedCode?: string;
  status: 'In Triage' | 'Under Treatment' | 'Stabilized' | 'Admitted to ICU' | 'Discharged';
  chiefSymptom: string;
}

export interface BillItem {
  id: string;
  description: string;
  category: 'Consultation' | 'Diagnostics' | 'Pharmacy' | 'Room Charges' | 'Procedures' | 'Other';
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Bill {
  id: string;
  billId: string; // INV-2026-4821
  patientId: string;
  patientName: string;
  date: string;
  items: BillItem[];
  subtotal: number;
  discount: number;
  tax: number;
  insuranceCoverage: number;
  totalPayable: number;
  amountPaid: number;
  dueAmount: number;
  paymentMethod?: 'Cash' | 'Card' | 'UPI' | 'Insurance';
  status: 'Paid' | 'Partially Paid' | 'Pending' | 'Cancelled';
}

export interface InsuranceClaim {
  id: string;
  claimId: string; // CLM-2026-9021
  patientId: string;
  patientName: string;
  provider: string; // e.g. Star Health / ICICI Lombard
  policyNo: string;
  claimAmount: number;
  approvedAmount?: number;
  submissionDate: string;
  status: 'Draft' | 'Submitted' | 'Under Review' | 'Approved' | 'Rejected' | 'Settled';
  timeline: {
    date: string;
    status: string;
    note: string;
  }[];
}

export interface Staff {
  id: string;
  employeeId: string;
  name: string;
  category: 'Doctor' | 'Nurse' | 'Receptionist' | 'Lab Technician' | 'Pharmacist' | 'Admin' | 'Support';
  department: string;
  shift: 'Morning' | 'Evening' | 'Night' | 'Rotating';
  phone: string;
  email: string;
  status: 'On Duty' | 'Off Duty' | 'On Leave';
  joiningDate: string;
}

export interface Notification {
  id: string;
  type: 'appointment' | 'lab' | 'billing' | 'insurance' | 'emergency' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: UserRole;
  action: string;
  module: string;
  record: string;
  ipAddress: string;
  status: 'Success' | 'Warning' | 'Failed';
}
