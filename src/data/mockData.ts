import {
  Patient,
  Doctor,
  Appointment,
  Consultation,
  Prescription,
  LabOrder,
  MedicineInventory,
  Bed,
  Admission,
  EmergencyCase,
  Bill,
  InsuranceClaim,
  Staff,
  Notification,
  AuditLog,
  User
} from '../types';

export const DEMO_USERS: User[] = [
  {
    id: 'u-admin',
    name: 'Dr. Arjun Mehta',
    email: 'admin@demo.eozka.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
    title: 'Hospital Administrator',
    hospital: 'CityCare Multispeciality Hospital, Gurugram'
  },
  {
    id: 'u-superadmin',
    name: 'Vikramaditya Sengupta',
    email: 'superadmin@demo.eozka.com',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    title: 'Group Chief Operations Officer',
    hospital: 'eOzka Health Ecosystem'
  },
  {
    id: 'u-doctor',
    name: 'Dr. Priya Rao',
    email: 'doctor@demo.eozka.com',
    role: 'doctor',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200',
    title: 'Senior Consultant Cardiology',
    department: 'Cardiology',
    hospital: 'CityCare Multispeciality Hospital, Gurugram'
  },
  {
    id: 'u-nurse',
    name: 'Sister Sunita Sharma',
    email: 'nurse@demo.eozka.com',
    role: 'nurse',
    avatar: 'https://images.unsplash.com/photo-1594824813566-88855ce7890b?auto=format&fit=crop&q=80&w=200',
    title: 'Head ICU Nursing Officer',
    department: 'Critical Care',
    hospital: 'CityCare Multispeciality Hospital, Gurugram'
  },
  {
    id: 'u-reception',
    name: 'Rohan Gupta',
    email: 'reception@demo.eozka.com',
    role: 'receptionist',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    title: 'Front Office Lead',
    department: 'Outpatient Reception',
    hospital: 'CityCare Multispeciality Hospital, Gurugram'
  },
  {
    id: 'u-lab',
    name: 'Dr. Rajesh Nair',
    email: 'lab@demo.eozka.com',
    role: 'lab_staff',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
    title: 'Lead Pathologist',
    department: 'Pathology & Diagnostics',
    hospital: 'CityCare Multispeciality Hospital, Gurugram'
  },
  {
    id: 'u-pharmacy',
    name: 'Anjali Deshmukh',
    email: 'pharmacy@demo.eozka.com',
    role: 'pharmacist',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    title: 'Chief Pharmacist',
    department: 'Hospital Pharmacy',
    hospital: 'CityCare Multispeciality Hospital, Gurugram'
  },
  {
    id: 'u-patient',
    name: 'Rahul Sharma',
    email: 'patient@demo.eozka.com',
    role: 'patient',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    title: 'Patient (ID: PT-2026-001284)',
    hospital: 'CityCare Multispeciality Hospital, Gurugram'
  }
];

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'p-1',
    patientId: 'PT-2026-001284',
    name: 'Rahul Sharma',
    age: 42,
    gender: 'Male',
    bloodGroup: 'B+',
    phone: '+91 98765 43210',
    email: 'rahul.sharma@example.com',
    aadhaar: '4521 8901 2345',
    address: 'Flat 402, Oakwood Towers, DLF Phase 5, Gurugram',
    emergencyContact: {
      name: 'Sunita Sharma',
      relationship: 'Spouse',
      phone: '+91 98765 43211'
    },
    allergies: ['Penicillin', 'Dust Mites'],
    lastVisit: '2026-08-13',
    status: 'Active',
    registrationDate: '2025-03-15',
    vitals: {
      bloodPressure: '128/82',
      heartRate: 74,
      temperature: 98.6,
      spO2: 99,
      respiratoryRate: 16,
      weight: 78,
      height: 175,
      recordedAt: '2026-08-13 10:24 AM'
    }
  },
  {
    id: 'p-2',
    patientId: 'PT-2026-001285',
    name: 'Ananya Verma',
    age: 29,
    gender: 'Female',
    bloodGroup: 'O+',
    phone: '+91 98123 45678',
    email: 'ananya.v@example.com',
    aadhaar: '7812 3456 9012',
    address: 'Sector 54, Sun City, Gurugram',
    emergencyContact: {
      name: 'Rohit Verma',
      relationship: 'Brother',
      phone: '+91 98123 45679'
    },
    allergies: ['Sulfa Drugs'],
    lastVisit: '2026-08-12',
    status: 'Admitted',
    registrationDate: '2025-06-10',
    vitals: {
      bloodPressure: '118/76',
      heartRate: 80,
      temperature: 99.1,
      spO2: 98,
      respiratoryRate: 18,
      weight: 62,
      height: 163,
      recordedAt: '2026-08-12 04:15 PM'
    }
  },
  {
    id: 'p-3',
    patientId: 'PT-2026-001286',
    name: 'Vikram Malhotra',
    age: 58,
    gender: 'Male',
    bloodGroup: 'A+',
    phone: '+91 99887 76655',
    email: 'v.malhotra@example.com',
    aadhaar: '3456 7890 1234',
    address: 'C-12, Vasant Vihar, New Delhi',
    emergencyContact: {
      name: 'Kavita Malhotra',
      relationship: 'Wife',
      phone: '+91 99887 76656'
    },
    allergies: ['None'],
    lastVisit: '2026-08-13',
    status: 'Emergency',
    registrationDate: '2024-11-20',
    vitals: {
      bloodPressure: '150/95',
      heartRate: 110,
      temperature: 98.4,
      spO2: 94,
      respiratoryRate: 22,
      weight: 84,
      height: 172,
      recordedAt: '2026-08-13 11:05 AM'
    }
  },
  {
    id: 'p-4',
    patientId: 'PT-2026-001287',
    name: 'Pooja Hegde',
    age: 35,
    gender: 'Female',
    bloodGroup: 'AB+',
    phone: '+91 97654 32109',
    email: 'pooja.h@example.com',
    aadhaar: '9012 3456 7812',
    address: 'Golf Course Road, Sector 42, Gurugram',
    emergencyContact: {
      name: 'Kiran Hegde',
      relationship: 'Husband',
      phone: '+91 97654 32110'
    },
    allergies: ['Latex'],
    lastVisit: '2026-08-10',
    status: 'Follow-up',
    registrationDate: '2026-01-14'
  },
  {
    id: 'p-5',
    patientId: 'PT-2026-001288',
    name: 'Harpreet Singh',
    age: 64,
    gender: 'Male',
    bloodGroup: 'O-',
    phone: '+91 98450 12345',
    email: 'harpreet.singh@example.com',
    aadhaar: '5678 9012 3456',
    address: 'Phase 3, Cyber City, Gurugram',
    emergencyContact: {
      name: 'Gurpreet Singh',
      relationship: 'Son',
      phone: '+91 98450 12346'
    },
    allergies: ['Aspirin'],
    lastVisit: '2026-08-08',
    status: 'Discharged',
    registrationDate: '2025-09-02'
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    doctorId: 'DOC-101',
    name: 'Dr. Priya Rao',
    specialization: 'Interventional Cardiology',
    department: 'Cardiology',
    registrationNumber: 'MCI-2012-48912',
    experienceYears: 14,
    availabilityStatus: 'In Consultation',
    patientsTodayCount: 18,
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200',
    opdRoom: 'OPD Block A, Room 104'
  },
  {
    id: 'doc-2',
    doctorId: 'DOC-102',
    name: 'Dr. Rajesh Iyer',
    specialization: 'Orthopedics & Joint Replacement',
    department: 'Orthopedics',
    registrationNumber: 'MCI-2008-32104',
    experienceYears: 18,
    availabilityStatus: 'Available',
    patientsTodayCount: 14,
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
    opdRoom: 'OPD Block B, Room 201'
  },
  {
    id: 'doc-3',
    doctorId: 'DOC-103',
    name: 'Dr. Sunita Kulkarni',
    specialization: 'Neurology & Stroke Specialist',
    department: 'Neurology',
    registrationNumber: 'MCI-2015-77210',
    experienceYears: 11,
    availabilityStatus: 'In Consultation',
    patientsTodayCount: 12,
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1594824813566-88855ce7890b?auto=format&fit=crop&q=80&w=200',
    opdRoom: 'OPD Block C, Room 302'
  },
  {
    id: 'doc-4',
    doctorId: 'DOC-104',
    name: 'Dr. Amitav Banerjee',
    specialization: 'General Internal Medicine',
    department: 'General Medicine',
    registrationNumber: 'MCI-2010-54321',
    experienceYears: 16,
    availabilityStatus: 'Available',
    patientsTodayCount: 22,
    rating: 4.7,
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
    opdRoom: 'OPD Block A, Room 101'
  },
  {
    id: 'doc-5',
    doctorId: 'DOC-105',
    name: 'Dr. Meera Nambiar',
    specialization: 'Pediatrics & Neonatology',
    department: 'Pediatrics',
    registrationNumber: 'MCI-2018-91023',
    experienceYears: 9,
    availabilityStatus: 'Available',
    patientsTodayCount: 16,
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    opdRoom: 'OPD Block D, Room 405'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    appointmentId: 'AP-2026-01942',
    tokenNo: 'C-024',
    patientId: 'PT-2026-001284',
    patientName: 'Rahul Sharma',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Priya Rao',
    department: 'Cardiology',
    date: '2026-08-13',
    time: '10:30 AM',
    type: 'Follow-up',
    status: 'Checked In',
    reason: 'Post-ECG Routine Checkup & Medication Review',
    paymentType: 'UPI',
    arrivalTime: '10:24 AM',
    notes: 'Patient reports mild tightness during evening walks'
  },
  {
    id: 'apt-2',
    appointmentId: 'AP-2026-01943',
    tokenNo: 'C-025',
    patientId: 'PT-2026-001287',
    patientName: 'Pooja Hegde',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Priya Rao',
    department: 'Cardiology',
    date: '2026-08-13',
    time: '11:00 AM',
    type: 'New Consultation',
    status: 'Scheduled',
    reason: 'Palpitations & shortness of breath',
    paymentType: 'Card'
  },
  {
    id: 'apt-3',
    appointmentId: 'AP-2026-01944',
    tokenNo: 'O-112',
    patientId: 'PT-2026-001285',
    patientName: 'Ananya Verma',
    doctorId: 'DOC-102',
    doctorName: 'Dr. Rajesh Iyer',
    department: 'Orthopedics',
    date: '2026-08-13',
    time: '11:30 AM',
    type: 'Diagnostic',
    status: 'Confirmed',
    reason: 'Right Knee MRI Evaluation',
    paymentType: 'Insurance'
  },
  {
    id: 'apt-4',
    appointmentId: 'AP-2026-01945',
    tokenNo: 'M-058',
    patientId: 'PT-2026-001288',
    patientName: 'Harpreet Singh',
    doctorId: 'DOC-104',
    doctorName: 'Dr. Amitav Banerjee',
    department: 'General Medicine',
    date: '2026-08-13',
    time: '09:45 AM',
    type: 'Follow-up',
    status: 'Completed',
    reason: 'Diabetes Type-2 Blood Sugar Review',
    paymentType: 'Cash'
  }
];

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx-1',
    prescriptionId: 'RX-2026-01822',
    patientId: 'PT-2026-001284',
    patientName: 'Rahul Sharma',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Priya Rao',
    department: 'Cardiology',
    date: '2026-08-13',
    medications: [
      {
        medicineName: 'Atorvastatin',
        dosage: '10 mg',
        frequency: '0-0-1',
        duration: '30 days',
        route: 'Oral',
        instructions: 'Take after dinner'
      },
      {
        medicineName: 'Metoprolol Succinate',
        dosage: '25 mg',
        frequency: '1-0-0',
        duration: '30 days',
        route: 'Oral',
        instructions: 'Take morning before food'
      },
      {
        medicineName: 'Ecosprin',
        dosage: '75 mg',
        frequency: '0-1-0',
        duration: '30 days',
        route: 'Oral',
        instructions: 'After lunch'
      }
    ],
    notes: 'Advised reduced salt intake and daily 30-min walk',
    dispensedStatus: 'Pending'
  }
];

export const INITIAL_LAB_ORDERS: LabOrder[] = [
  {
    id: 'lab-1',
    orderId: 'LAB-2026-4821',
    patientId: 'PT-2026-001284',
    patientName: 'Rahul Sharma',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Priya Rao',
    testName: 'Complete Blood Count (CBC)',
    department: 'Pathology',
    priority: 'Routine',
    sampleType: 'Whole Blood EDTA',
    status: 'Processing',
    orderedAt: '2026-08-13 10:40 AM',
    collectedAt: '2026-08-13 10:55 AM',
    results: [
      { parameter: 'Hemoglobin', result: '13.8', referenceRange: '13.0 - 17.0', unit: 'g/dL', status: 'Normal' },
      { parameter: 'Total WBC Count', result: '7,400', referenceRange: '4,000 - 11,000', unit: '/cu mm', status: 'Normal' },
      { parameter: 'Platelet Count', result: '2.45', referenceRange: '1.5 - 4.5', unit: 'Lakhs/cu mm', status: 'Normal' },
      { parameter: 'RBC Count', result: '4.8', referenceRange: '4.5 - 5.9', unit: 'Mill/cu mm', status: 'Normal' }
    ],
    technicianNotes: 'Sample run on Automated Hematology Analyzer Sysmex XN-1000.'
  },
  {
    id: 'lab-2',
    orderId: 'LAB-2026-4822',
    patientId: 'PT-2026-001284',
    patientName: 'Rahul Sharma',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Priya Rao',
    testName: 'Lipid Profile Complete',
    department: 'Biochemistry',
    priority: 'Routine',
    sampleType: 'Serum',
    status: 'Sample Pending',
    orderedAt: '2026-08-13 10:40 AM'
  },
  {
    id: 'lab-3',
    orderId: 'LAB-2026-4820',
    patientId: 'PT-2026-001286',
    patientName: 'Vikram Malhotra',
    doctorId: 'DOC-104',
    doctorName: 'Dr. Amitav Banerjee',
    testName: 'Troponin-I High Sensitivity',
    department: 'Biochemistry',
    priority: 'Stat',
    sampleType: 'Serum',
    status: 'Completed',
    orderedAt: '2026-08-13 09:15 AM',
    collectedAt: '2026-08-13 09:20 AM',
    completedAt: '2026-08-13 09:45 AM',
    verifiedBy: 'Dr. Rajesh Nair',
    results: [
      { parameter: 'hs-Troponin I', result: '45.2', referenceRange: '< 14.0', unit: 'pg/mL', status: 'Critical' }
    ]
  }
];

export const INITIAL_BEDS: Bed[] = [
  { id: 'b-101', bedCode: 'A-101', building: 'Main Wing', floor: '1st Floor', department: 'Cardiology', ward: 'Cardiology Ward A', room: '101', status: 'Available' },
  { id: 'b-102', bedCode: 'A-102', building: 'Main Wing', floor: '1st Floor', department: 'Cardiology', ward: 'Cardiology Ward A', room: '101', status: 'Occupied', occupiedByPatientId: 'PT-2026-001285', occupiedByPatientName: 'Ananya Verma', assignedDoctorName: 'Dr. Priya Rao', admissionDate: '2026-08-12', expectedDischarge: '2026-08-16' },
  { id: 'b-103', bedCode: 'A-103', building: 'Main Wing', floor: '1st Floor', department: 'Cardiology', ward: 'Cardiology Ward A', room: '102', status: 'Cleaning' },
  { id: 'b-104', bedCode: 'A-104', building: 'Main Wing', floor: '1st Floor', department: 'Cardiology', ward: 'Cardiology Ward A', room: '102', status: 'Available' },
  { id: 'b-201', bedCode: 'ICU-01', building: 'Critical Care Block', floor: '2nd Floor', department: 'ICU', ward: 'Intensive Care Unit', room: 'ICU-A', status: 'Occupied', occupiedByPatientId: 'PT-2026-001286', occupiedByPatientName: 'Vikram Malhotra', assignedDoctorName: 'Dr. Sunita Kulkarni', admissionDate: '2026-08-13', expectedDischarge: '2026-08-18' },
  { id: 'b-202', bedCode: 'ICU-02', building: 'Critical Care Block', floor: '2nd Floor', department: 'ICU', ward: 'Intensive Care Unit', room: 'ICU-A', status: 'Available' },
  { id: 'b-203', bedCode: 'ICU-03', building: 'Critical Care Block', floor: '2nd Floor', department: 'ICU', ward: 'Intensive Care Unit', room: 'ICU-B', status: 'Reserved' },
  { id: 'b-301', bedCode: 'D-301', building: 'Deluxe Tower', floor: '3rd Floor', department: 'Orthopedics', ward: 'Deluxe Private Ward', room: '301', status: 'Available' }
];

export const INITIAL_EMERGENCY_CASES: EmergencyCase[] = [
  {
    id: 'emg-1',
    caseId: 'EMG-2026-042',
    patientId: 'PT-2026-001286',
    patientName: 'Vikram Malhotra',
    age: 58,
    gender: 'Male',
    severity: 'Critical',
    department: 'Cardiology / ER',
    assignedDoctorName: 'Dr. Priya Rao',
    arrivalTime: '11:05 AM',
    bedCode: 'ICU-01',
    status: 'Admitted to ICU',
    chiefSymptom: 'Acute Chest Pain with ST Elevation on ECG'
  },
  {
    id: 'emg-2',
    caseId: 'EMG-2026-043',
    patientName: 'Karan Mehra',
    age: 31,
    gender: 'Male',
    severity: 'High',
    department: 'Orthopedics / Trauma',
    assignedDoctorName: 'Dr. Rajesh Iyer',
    arrivalTime: '11:35 AM',
    bedCode: 'A-104',
    status: 'Under Treatment',
    chiefSymptom: 'Road Traffic Accident — Suspected Fracture Right Femur'
  }
];

export const INITIAL_INVENTORY: MedicineInventory[] = [
  { id: 'med-1', name: 'Paracetamol 500mg', category: 'Analgesics', batchNo: 'PCM-2026-88', stock: 1450, reorderLevel: 200, expiryDate: '2027-11-30', pricePerUnit: 2.5, supplier: 'Cipla Healthcare', status: 'In Stock' },
  { id: 'med-2', name: 'Atorvastatin 10mg', category: 'Cardiovascular', batchNo: 'ATV-2026-12', stock: 620, reorderLevel: 100, expiryDate: '2027-08-15', pricePerUnit: 14.0, supplier: 'Sun Pharma', status: 'In Stock' },
  { id: 'med-3', name: 'Metoprolol Succinate 25mg', category: 'Cardiovascular', batchNo: 'MET-2026-05', stock: 85, reorderLevel: 100, expiryDate: '2026-09-20', pricePerUnit: 8.5, supplier: 'Torrent Pharma', status: 'Low Stock' },
  { id: 'med-4', name: 'Ecosprin 75mg', category: 'Antiplatelet', batchNo: 'ECO-2026-44', stock: 920, reorderLevel: 150, expiryDate: '2028-01-10', pricePerUnit: 4.2, supplier: 'USV India', status: 'In Stock' },
  { id: 'med-5', name: 'Amoxicillin 500mg', category: 'Antibiotics', batchNo: 'AMX-2026-09', stock: 45, reorderLevel: 100, expiryDate: '2026-10-05', pricePerUnit: 12.0, supplier: 'GlaxoSmithKline', status: 'Low Stock' }
];

export const INITIAL_BILLS: Bill[] = [
  {
    id: 'bill-1',
    billId: 'INV-2026-4821',
    patientId: 'PT-2026-001284',
    patientName: 'Rahul Sharma',
    date: '2026-08-13',
    items: [
      { id: 'bi-1', description: 'Specialist Cardiology OPD Consultation', category: 'Consultation', quantity: 1, unitPrice: 1200, amount: 1200 },
      { id: 'bi-2', description: 'Complete Blood Count (CBC) Test', category: 'Diagnostics', quantity: 1, unitPrice: 450, amount: 450 },
      { id: 'bi-3', description: 'Lipid Profile Complete', category: 'Diagnostics', quantity: 1, unitPrice: 800, amount: 800 }
    ],
    subtotal: 2450,
    discount: 0,
    tax: 122.5,
    insuranceCoverage: 0,
    totalPayable: 2572.5,
    amountPaid: 2572.5,
    dueAmount: 0,
    paymentMethod: 'UPI',
    status: 'Paid'
  }
];

export const INITIAL_STAFF: Staff[] = [
  { id: 'st-1', employeeId: 'EMP-1001', name: 'Dr. Arjun Mehta', category: 'Admin', department: 'Hospital Administration', shift: 'Morning', phone: '+91 98100 11223', email: 'arjun.m@citycare.org', status: 'On Duty', joiningDate: '2020-04-01' },
  { id: 'st-2', employeeId: 'EMP-1002', name: 'Dr. Priya Rao', category: 'Doctor', department: 'Cardiology', shift: 'Morning', phone: '+91 98100 22334', email: 'priya.rao@citycare.org', status: 'On Duty', joiningDate: '2021-06-15' },
  { id: 'st-3', employeeId: 'EMP-1003', name: 'Sister Sunita Sharma', category: 'Nurse', department: 'ICU Critical Care', shift: 'Morning', phone: '+91 98100 33445', email: 'sunita.s@citycare.org', status: 'On Duty', joiningDate: '2019-01-10' },
  { id: 'st-4', employeeId: 'EMP-1004', name: 'Rohan Gupta', category: 'Receptionist', department: 'Front Office', shift: 'Morning', phone: '+91 98100 44556', email: 'rohan.g@citycare.org', status: 'On Duty', joiningDate: '2022-09-01' },
  { id: 'st-5', employeeId: 'EMP-1005', name: 'Dr. Rajesh Nair', category: 'Lab Technician', department: 'Pathology', shift: 'Morning', phone: '+91 98100 55667', email: 'rajesh.n@citycare.org', status: 'On Duty', joiningDate: '2021-02-18' }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n-1',
    type: 'emergency',
    title: 'New Emergency Triage Alert',
    message: 'Patient Vikram Malhotra (PT-2026-001286) admitted with acute ST Elevation to ICU Bed-01.',
    timestamp: '11:05 AM',
    read: false
  },
  {
    id: 'n-2',
    type: 'lab',
    title: 'Critical Lab Value Alert',
    message: 'hs-Troponin I result for Order LAB-2026-4820 is CRITICAL (45.2 pg/mL). Verified by Dr. Nair.',
    timestamp: '09:46 AM',
    read: false
  },
  {
    id: 'n-3',
    type: 'appointment',
    title: 'Patient Checked In',
    message: 'Rahul Sharma (Token C-024) has checked in for OPD Cardiology consultation.',
    timestamp: '10:24 AM',
    read: true
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '13 Aug 2026, 11:05 AM',
    user: 'Dr. Priya Rao',
    role: 'doctor',
    action: 'Admitted Patient to ICU',
    module: 'IPD / Emergency',
    record: 'Patient PT-2026-001286 (Vikram Malhotra)',
    ipAddress: '192.168.10.45',
    status: 'Success'
  },
  {
    id: 'log-2',
    timestamp: '13 Aug 2026, 10:40 AM',
    user: 'Dr. Priya Rao',
    role: 'doctor',
    action: 'Created Prescription & Ordered Lab Tests',
    module: 'Clinical Consultation',
    record: 'Prescription RX-2026-01822 / Lab LAB-2026-4821',
    ipAddress: '192.168.10.45',
    status: 'Success'
  },
  {
    id: 'log-3',
    timestamp: '13 Aug 2026, 10:24 AM',
    user: 'Rohan Gupta',
    role: 'receptionist',
    action: 'Checked-in OPD Token C-024',
    module: 'OPD Queue',
    record: 'Appointment AP-2026-01942',
    ipAddress: '192.168.10.12',
    status: 'Success'
  }
];
