import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Dashboard from './pages/Dashboard';
import PatientList from './pages/patients/PatientList';
import PatientCreate from './pages/patients/PatientCreate';
import PatientView from './pages/patients/PatientView';
import PrescriptionList from './pages/prescriptions/PrescriptionList';
import PrescriptionCreate from './pages/prescriptions/PrescriptionCreate';
import InventoryList from './pages/inventory/InventoryList';
import POS from './pages/pos/POS';
import DoctorList from './pages/doctors/DoctorList';
import LaboratoryList from './pages/laboratory/LaboratoryList';
import Reports from './pages/reports/Reports';
import AdminSettings from './pages/admin/AdminSettings';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                
                {/* Patient Management */}
                <Route path="patients" element={<PatientList />} />
                <Route path="patients/create" element={<PatientCreate />} />
                <Route path="patients/:id" element={<PatientView />} />
                
                {/* Prescription & Dispensing */}
                <Route path="prescriptions" element={<PrescriptionList />} />
                <Route path="prescriptions/create" element={<PrescriptionCreate />} />
                
                {/* Inventory & Drug Management */}
                <Route path="inventory" element={<InventoryList />} />
                
                {/* Billing & Point of Sale */}
                <Route path="pos" element={<POS />} />
                
                {/* Doctor & Clinical Module */}
                <Route path="doctors" element={<DoctorList />} />
                
                {/* Laboratory Module */}
                <Route path="laboratory" element={<LaboratoryList />} />
                
                {/* Reports & Analytics */}
                <Route path="reports" element={<Reports />} />
                
                {/* Admin, Security & Compliance */}
                <Route path="admin" element={<AdminSettings />} />
            </Route>
        </Routes>
    );
}

export default App;
