import React from 'react';
import { useApp } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { PatientsPage } from './pages/PatientsPage';
import { PatientProfilePage } from './pages/PatientProfilePage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { OPDQueuePage } from './pages/OPDQueuePage';
import { DoctorDashboard } from './pages/DoctorDashboard';
import { ConsultationPage } from './pages/ConsultationPage';
import { LaboratoryPage } from './pages/LaboratoryPage';
import { PharmacyPage } from './pages/PharmacyPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { BedManagementPage } from './pages/BedManagementPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { BillingPage } from './pages/BillingPage';
import { InsurancePage } from './pages/InsurancePage';
import { StaffPage } from './pages/StaffPage';
import { ReportsPage } from './pages/ReportsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AuditLogPage } from './pages/AuditLogPage';
import { SettingsPage } from './pages/SettingsPage';
import { PatientPortalPage } from './pages/PatientPortalPage';

export const MainApp: React.FC = () => {
  const { activePage } = useApp();

  // Full-screen non-shell pages
  if (activePage === 'landing') {
    return <LandingPage />;
  }

  if (activePage === 'login') {
    return <LoginPage />;
  }

  // Shell Layout Pages
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'patients':
        return <PatientsPage />;
      case 'patient_profile':
      case 'medical_records':
        return <PatientProfilePage />;
      case 'appointments':
        return <AppointmentsPage />;
      case 'opd_queue':
        return <OPDQueuePage />;
      case 'doctor_dashboard':
        return <DoctorDashboard />;
      case 'consultation':
        return <ConsultationPage />;
      case 'laboratory':
        return <LaboratoryPage />;
      case 'pharmacy':
        return <PharmacyPage />;
      case 'admissions':
        return <AdmissionsPage />;
      case 'beds':
        return <BedManagementPage />;
      case 'emergency':
        return <EmergencyPage />;
      case 'billing':
        return <BillingPage />;
      case 'insurance':
        return <InsurancePage />;
      case 'doctors':
      case 'staff':
        return <StaffPage />;
      case 'reports':
        return <ReportsPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'audit_log':
        return <AuditLogPage />;
      case 'settings':
        return <SettingsPage />;
      case 'patient_portal':
        return <PatientPortalPage />;
      default:
        return <AdminDashboard />;
    }
  };

  return <AppShell>{renderPage()}</AppShell>;
};
