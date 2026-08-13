import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Patient,
  Doctor,
  Appointment,
  Consultation,
  Prescription,
  LabOrder,
  LabStatus,
  LabResultItem,
  MedicineInventory,
  Bed,
  BedStatus,
  Admission,
  EmergencyCase,
  Bill,
  Staff,
  Notification,
  AuditLog
} from '../types';
import {
  DEMO_USERS,
  INITIAL_PATIENTS,
  INITIAL_DOCTORS,
  INITIAL_APPOINTMENTS,
  INITIAL_PRESCRIPTIONS,
  INITIAL_LAB_ORDERS,
  INITIAL_BEDS,
  INITIAL_EMERGENCY_CASES,
  INITIAL_INVENTORY,
  INITIAL_BILLS,
  INITIAL_STAFF,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS
} from '../data/mockData';

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  currentUser: User;
  switchRole: (role: UserRole) => void;
  activePage: string;
  setActivePage: (page: string) => void;
  selectedPatientId: string | null;
  setSelectedPatientId: (id: string | null) => void;
  
  // Entities State
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  labOrders: LabOrder[];
  beds: Bed[];
  emergencyCases: EmergencyCase[];
  inventory: MedicineInventory[];
  bills: Bill[];
  staff: Staff[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  
  // Actions
  registerPatient: (patient: Partial<Patient>) => Patient;
  bookAppointment: (apt: Partial<Appointment>) => Appointment;
  checkInAppointment: (id: string) => void;
  createPrescription: (rx: Partial<Prescription>) => Prescription;
  orderLabTest: (lab: Partial<LabOrder>) => LabOrder;
  updateLabStatus: (id: string, status: LabStatus, results?: LabResultItem[]) => void;
  dispenseMedication: (prescriptionId: string) => void;
  admitPatient: (bedId: string, patientId: string, doctorName: string) => void;
  updateBedStatus: (bedId: string, status: BedStatus) => void;
  generateBill: (billData: Partial<Bill>) => Bill;
  payBill: (billId: string, paymentMethod: 'Cash' | 'Card' | 'UPI' | 'Insurance') => void;
  markNotificationRead: (id: string) => void;
  
  // Modals & UI Controls
  isQuickActionOpen: boolean;
  setIsQuickActionOpen: (open: boolean) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  isAiAssistantOpen: boolean;
  setIsAiAssistantOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Toast System
  toasts: Toast[];
  addToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;

  // Interactive Demo Scenario Runner
  demoStep: number;
  runDemoStep: (stepNumber: number) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(DEMO_USERS[0]); // Default Admin Dr. Arjun Mehta
  const [activePage, setActivePage] = useState<string>('landing'); // Start at landing/login or dashboard
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>('PT-2026-001284');

  // State Entities
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(INITIAL_PRESCRIPTIONS);
  const [labOrders, setLabOrders] = useState<LabOrder[]>(INITIAL_LAB_ORDERS);
  const [beds, setBeds] = useState<Bed[]>(INITIAL_BEDS);
  const [emergencyCases, setEmergencyCases] = useState<EmergencyCase[]>(INITIAL_EMERGENCY_CASES);
  const [inventory, setInventory] = useState<MedicineInventory[]>(INITIAL_INVENTORY);
  const [bills, setBills] = useState<Bill[]>(INITIAL_BILLS);
  const [staff, setStaff] = useState<Staff[]>(INITIAL_STAFF);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // UI States
  const [isQuickActionOpen, setIsQuickActionOpen] = useState<boolean>(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [demoStep, setDemoStep] = useState<number>(0);

  // Helper for adding toast notifications
  const addToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Helper for logging actions into Audit Trail
  const logAudit = (action: string, moduleName: string, recordName: string, status: 'Success' | 'Warning' | 'Failed' = 'Success') => {
    const newLog: AuditLog = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      user: currentUser.name,
      role: currentUser.role,
      action,
      module: moduleName,
      record: recordName,
      ipAddress: '192.168.10.' + Math.floor(Math.random() * 80 + 10),
      status
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Switch Role helper
  const switchRole = (role: UserRole) => {
    const userMatch = DEMO_USERS.find(u => u.role === role) || DEMO_USERS[0];
    setCurrentUser(userMatch);
    addToast('Switched Persona', `Logged in as ${userMatch.name} (${userMatch.title})`, 'info');
    logAudit(`Switched role to ${role}`, 'Security & Session', userMatch.email);

    // Route to appropriate view if on dashboard
    if (role === 'doctor') setActivePage('doctor_dashboard');
    else if (role === 'lab_staff') setActivePage('laboratory');
    else if (role === 'pharmacist') setActivePage('pharmacy');
    else if (role === 'patient') setActivePage('patient_portal');
    else if (role === 'receptionist') setActivePage('opd_queue');
    else setActivePage('dashboard');
  };

  // Action 1: Register Patient
  const registerPatient = (data: Partial<Patient>): Patient => {
    const newIdNum = patients.length + 1289;
    const newPatient: Patient = {
      id: 'p-' + Date.now(),
      patientId: `PT-2026-00${newIdNum}`,
      name: data.name || 'New Patient',
      age: data.age || 30,
      gender: data.gender || 'Male',
      bloodGroup: data.bloodGroup || 'O+',
      phone: data.phone || '+91 98000 00000',
      email: data.email || 'patient@example.com',
      aadhaar: data.aadhaar || '1234 5678 9012',
      address: data.address || 'Gurugram, Haryana',
      emergencyContact: data.emergencyContact || { name: 'Relative', relationship: 'Family', phone: '+91 98000 00001' },
      allergies: data.allergies || [],
      lastVisit: new Date().toISOString().split('T')[0],
      status: 'Active',
      registrationDate: new Date().toISOString().split('T')[0]
    };
    setPatients(prev => [newPatient, ...prev]);
    setSelectedPatientId(newPatient.patientId);
    addToast('Patient Registered', `Patient ID ${newPatient.patientId} created for ${newPatient.name}.`);
    logAudit('Registered new patient', 'Patient Management', newPatient.patientId);
    return newPatient;
  };

  // Action 2: Book Appointment
  const bookAppointment = (data: Partial<Appointment>): Appointment => {
    const tokenIndex = appointments.length + 25;
    const newApt: Appointment = {
      id: 'apt-' + Date.now(),
      appointmentId: `AP-2026-0${1945 + appointments.length}`,
      tokenNo: `C-0${tokenIndex}`,
      patientId: data.patientId || 'PT-2026-001284',
      patientName: data.patientName || 'Rahul Sharma',
      doctorId: data.doctorId || 'DOC-101',
      doctorName: data.doctorName || 'Dr. Priya Rao',
      department: data.department || 'Cardiology',
      date: data.date || new Date().toISOString().split('T')[0],
      time: data.time || '10:30 AM',
      type: data.type || 'New Consultation',
      status: 'Scheduled',
      reason: data.reason || 'General Health Consultation',
      paymentType: data.paymentType || 'UPI'
    };
    setAppointments(prev => [newApt, ...prev]);
    addToast('Appointment Booked', `Appointment ${newApt.appointmentId} confirmed for ${newApt.patientName}.`);
    logAudit('Booked OPD Appointment', 'Appointments', newApt.appointmentId);
    return newApt;
  };

  // Action 3: Check In Appointment
  const checkInAppointment = (id: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'Checked In', arrivalTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } : a));
    const apt = appointments.find(a => a.id === id);
    addToast('Patient Checked-In', `${apt?.patientName || 'Patient'} is now marked as Checked In for ${apt?.doctorName}.`, 'info');
    logAudit('Checked in OPD patient', 'OPD Queue', apt?.appointmentId || id);
  };

  // Action 4: Create Prescription
  const createPrescription = (data: Partial<Prescription>): Prescription => {
    const newRx: Prescription = {
      id: 'rx-' + Date.now(),
      prescriptionId: `RX-2026-0${1823 + prescriptions.length}`,
      patientId: data.patientId || 'PT-2026-001284',
      patientName: data.patientName || 'Rahul Sharma',
      doctorId: data.doctorId || currentUser.name,
      doctorName: data.doctorName || currentUser.name,
      department: data.department || 'Cardiology',
      date: new Date().toISOString().split('T')[0],
      medications: data.medications || [],
      notes: data.notes || '',
      dispensedStatus: 'Pending'
    };
    setPrescriptions(prev => [newRx, ...prev]);
    addToast('Prescription Saved', `Prescription ${newRx.prescriptionId} issued for ${newRx.patientName}.`);
    logAudit('Created Prescription', 'Clinical Workspace', newRx.prescriptionId);
    return newRx;
  };

  // Action 5: Order Lab Test
  const orderLabTest = (data: Partial<LabOrder>): LabOrder => {
    const newOrder: LabOrder = {
      id: 'lab-' + Date.now(),
      orderId: `LAB-2026-${4823 + labOrders.length}`,
      patientId: data.patientId || 'PT-2026-001284',
      patientName: data.patientName || 'Rahul Sharma',
      doctorId: data.doctorId || currentUser.name,
      doctorName: data.doctorName || currentUser.name,
      testName: data.testName || 'Complete Blood Count (CBC)',
      department: data.department || 'Pathology',
      priority: data.priority || 'Routine',
      sampleType: data.sampleType || 'Whole Blood',
      status: 'Ordered',
      orderedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setLabOrders(prev => [newOrder, ...prev]);
    addToast('Lab Test Ordered', `Order ${newOrder.orderId} (${newOrder.testName}) generated.`);
    logAudit('Ordered Diagnostic Test', 'Laboratory', newOrder.orderId);
    return newOrder;
  };

  // Action 6: Update Lab Status & Results
  const updateLabStatus = (id: string, status: LabStatus, results?: LabResultItem[]) => {
    setLabOrders(prev => prev.map(o => {
      if (o.id === id) {
        return {
          ...o,
          status,
          results: results || o.results,
          completedAt: status === 'Completed' || status === 'Verified' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : o.completedAt,
          verifiedBy: status === 'Verified' ? currentUser.name : o.verifiedBy
        };
      }
      return o;
    }));
    const order = labOrders.find(o => o.id === id);
    addToast('Lab Order Updated', `Lab Test ${order?.orderId} marked as ${status}.`, 'info');
    logAudit(`Updated Lab Status to ${status}`, 'Laboratory', order?.orderId || id);
  };

  // Action 7: Dispense Medication
  const dispenseMedication = (prescriptionId: string) => {
    setPrescriptions(prev => prev.map(p => p.id === prescriptionId ? { ...p, dispensedStatus: 'Dispensed' } : p));
    const rx = prescriptions.find(p => p.id === prescriptionId);
    addToast('Medications Dispensed', `Medicines for Prescription ${rx?.prescriptionId} handed to ${rx?.patientName}.`);
    logAudit('Dispensed Prescription', 'Pharmacy', rx?.prescriptionId || prescriptionId);
  };

  // Action 8: Admit Patient & Assign Bed
  const admitPatient = (bedId: string, patientId: string, doctorName: string) => {
    const patientObj = patients.find(p => p.patientId === patientId || p.id === patientId);
    const patientName = patientObj ? patientObj.name : 'Rahul Sharma';

    setBeds(prev => prev.map(b => b.id === bedId ? {
      ...b,
      status: 'Occupied',
      occupiedByPatientId: patientObj?.patientId || patientId,
      occupiedByPatientName: patientName,
      assignedDoctorName: doctorName,
      admissionDate: new Date().toISOString().split('T')[0],
      expectedDischarge: '2026-08-18'
    } : b));

    addToast('Patient Admitted', `${patientName} assigned to Bed ${beds.find(b => b.id === bedId)?.bedCode}.`);
    logAudit('Admitted Patient & Assigned Bed', 'IPD Admissions', patientName);
  };

  const updateBedStatus = (bedId: string, status: BedStatus) => {
    setBeds(prev => prev.map(b => b.id === bedId ? { ...b, status } : b));
    addToast('Bed Status Updated', `Bed status updated to ${status}.`, 'info');
  };

  // Action 9: Generate & Pay Bill
  const generateBill = (billData: Partial<Bill>): Bill => {
    const sub = billData.subtotal || 2450;
    const tax = sub * 0.05;
    const total = sub + tax;

    const newBill: Bill = {
      id: 'bill-' + Date.now(),
      billId: `INV-2026-${4822 + bills.length}`,
      patientId: billData.patientId || 'PT-2026-001284',
      patientName: billData.patientName || 'Rahul Sharma',
      date: new Date().toISOString().split('T')[0],
      items: billData.items || [
        { id: 'bi-1', description: 'Consultation & Diagnostics', category: 'Consultation', quantity: 1, unitPrice: sub, amount: sub }
      ],
      subtotal: sub,
      discount: 0,
      tax: tax,
      insuranceCoverage: 0,
      totalPayable: total,
      amountPaid: 0,
      dueAmount: total,
      status: 'Pending'
    };
    setBills(prev => [newBill, ...prev]);
    addToast('Invoice Generated', `Invoice ${newBill.billId} generated for ₹${total.toLocaleString('en-IN')}.`);
    logAudit('Generated Invoice', 'Billing', newBill.billId);
    return newBill;
  };

  const payBill = (billId: string, paymentMethod: 'Cash' | 'Card' | 'UPI' | 'Insurance') => {
    setBills(prev => prev.map(b => {
      if (b.id === billId || b.billId === billId) {
        return {
          ...b,
          amountPaid: b.totalPayable,
          dueAmount: 0,
          paymentMethod,
          status: 'Paid'
        };
      }
      return b;
    }));
    addToast('Payment Received', `Invoice ${billId} paid via ${paymentMethod}. Status: PAID.`);
    logAudit(`Processed ${paymentMethod} Payment`, 'Billing', billId);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Interactive 14-Step Demo Runner
  const runDemoStep = (stepNumber: number) => {
    setDemoStep(stepNumber);
    switch (stepNumber) {
      case 1:
        // Register Rahul Sharma
        switchRole('receptionist');
        registerPatient({ name: 'Rahul Sharma', age: 42, phone: '+91 98765 43210', gender: 'Male', bloodGroup: 'B+' });
        setActivePage('patients');
        break;
      case 2:
        // Book Cardiology appointment
        bookAppointment({
          patientId: 'PT-2026-001284',
          patientName: 'Rahul Sharma',
          doctorId: 'DOC-101',
          doctorName: 'Dr. Priya Rao',
          department: 'Cardiology',
          time: '10:30 AM',
          type: 'Follow-up'
        });
        setActivePage('appointments');
        break;
      case 3:
        // Check in patient
        if (appointments.length > 0) checkInAppointment(appointments[0].id);
        setActivePage('opd_queue');
        break;
      case 4:
        // Doctor consultation
        switchRole('doctor');
        setActivePage('consultation');
        break;
      case 5:
        // Create Prescription
        createPrescription({
          patientId: 'PT-2026-001284',
          patientName: 'Rahul Sharma',
          doctorId: 'DOC-101',
          doctorName: 'Dr. Priya Rao',
          medications: [
            { medicineName: 'Paracetamol 500mg', dosage: '500 mg', frequency: '1-0-1', duration: '3 days', route: 'Oral', instructions: 'After food' },
            { medicineName: 'Atorvastatin 10mg', dosage: '10 mg', frequency: '0-0-1', duration: '30 days', route: 'Oral', instructions: 'After dinner' }
          ]
        });
        break;
      case 6:
        // Order Lab Tests
        orderLabTest({ patientId: 'PT-2026-001284', patientName: 'Rahul Sharma', testName: 'Complete Blood Count (CBC)', priority: 'Routine' });
        orderLabTest({ patientId: 'PT-2026-001284', patientName: 'Rahul Sharma', testName: 'Lipid Profile Complete', priority: 'Routine' });
        break;
      case 7:
        // Lab Processing & Result
        switchRole('lab_staff');
        setActivePage('laboratory');
        if (labOrders.length > 0) updateLabStatus(labOrders[0].id, 'Completed');
        break;
      case 8:
        // Doctor receives Lab Ready notification
        addToast('Lab Report Ready', 'CBC report for Rahul Sharma (PT-2026-001284) is completed and verified.', 'info');
        break;
      case 9:
        // Patient portal display
        switchRole('patient');
        setActivePage('patient_portal');
        break;
      case 10:
        // Pharmacy Dispensing
        switchRole('pharmacist');
        setActivePage('pharmacy');
        if (prescriptions.length > 0) dispenseMedication(prescriptions[0].id);
        break;
      case 11:
        // Generate Bill
        switchRole('admin');
        generateBill({ patientId: 'PT-2026-001284', patientName: 'Rahul Sharma', subtotal: 2450 });
        setActivePage('billing');
        break;
      case 12:
        // Pay via UPI
        payBill(bills[0]?.billId || 'INV-2026-4821', 'UPI');
        break;
      case 13:
        // Complete state update verified
        addToast('Workflow Complete', 'End-to-end patient operational journey finished with paid invoice status.', 'success');
        setActivePage('dashboard');
        break;
      default:
        break;
    }
  };

  const resetDemoData = () => {
    setPatients(INITIAL_PATIENTS);
    setDoctors(INITIAL_DOCTORS);
    setAppointments(INITIAL_APPOINTMENTS);
    setPrescriptions(INITIAL_PRESCRIPTIONS);
    setLabOrders(INITIAL_LAB_ORDERS);
    setBeds(INITIAL_BEDS);
    setEmergencyCases(INITIAL_EMERGENCY_CASES);
    setInventory(INITIAL_INVENTORY);
    setBills(INITIAL_BILLS);
    setStaff(INITIAL_STAFF);
    setNotifications(INITIAL_NOTIFICATIONS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setDemoStep(0);
    addToast('Demo Data Reset', 'All simulated healthcare entities restored to initial state.');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        switchRole,
        activePage,
        setActivePage,
        selectedPatientId,
        setSelectedPatientId,
        patients,
        doctors,
        appointments,
        prescriptions,
        labOrders,
        beds,
        emergencyCases,
        inventory,
        bills,
        staff,
        notifications,
        auditLogs,
        registerPatient,
        bookAppointment,
        checkInAppointment,
        createPrescription,
        orderLabTest,
        updateLabStatus,
        dispenseMedication,
        admitPatient,
        updateBedStatus,
        generateBill,
        payBill,
        markNotificationRead,
        isQuickActionOpen,
        setIsQuickActionOpen,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isAiAssistantOpen,
        setIsAiAssistantOpen,
        searchQuery,
        setSearchQuery,
        toasts,
        addToast,
        removeToast,
        demoStep,
        runDemoStep,
        resetDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
