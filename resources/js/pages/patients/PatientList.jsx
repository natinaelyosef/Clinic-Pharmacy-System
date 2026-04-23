import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MagnifyingGlassIcon, PlusIcon, EyeIcon, PencilIcon } from '@heroicons/react/24/outline';

const mockPatients = [
    { id: 1, name: 'John Doe', dob: '1985-03-15', phone: '+1-555-0101', email: 'john@example.com', chronicConditions: ['Diabetes'], lastVisit: '2024-01-15' },
    { id: 2, name: 'Jane Smith', dob: '1990-07-22', phone: '+1-555-0102', email: 'jane@example.com', chronicConditions: ['Hypertension'], lastVisit: '2024-01-14' },
    { id: 3, name: 'Robert Johnson', dob: '1978-11-30', phone: '+1-555-0103', email: 'robert@example.com', chronicConditions: ['Asthma'], lastVisit: '2024-01-13' },
    { id: 4, name: 'Emily Davis', dob: '1995-05-18', phone: '+1-555-0104', email: 'emily@example.com', chronicConditions: [], lastVisit: '2024-01-12' },
    { id: 5, name: 'Michael Wilson', dob: '1982-09-25', phone: '+1-555-0105', email: 'michael@example.com', chronicConditions: ['Diabetes', 'Hypertension'], lastVisit: '2024-01-11' },
];

export default function PatientList() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCondition, setFilterCondition] = useState('');

    const filteredPatients = mockPatients.filter(patient => {
        const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            patient.phone.includes(searchTerm) ||
            patient.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = !filterCondition || patient.chronicConditions.includes(filterCondition);
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Patient Management</h1>
                <Link
                    to="/patients/create"
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Register Patient
                </Link>
            </div>

            {/* Search and Filters */}
            <div className="bg-white shadow rounded-lg p-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, phone, or email..."
                            className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                        value={filterCondition}
                        onChange={(e) => setFilterCondition(e.target.value)}
                    >
                        <option value="">All Conditions</option>
                        <option value="Diabetes">Diabetes</option>
                        <option value="Hypertension">Hypertension</option>
                        <option value="Asthma">Asthma</option>
                    </select>
                </div>
            </div>

            {/* Patient Table */}
            <div className="bg-white shadow overflow-hidden rounded-lg">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date of Birth</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Chronic Conditions</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Visit</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredPatients.map((patient) => (
                                <tr key={patient.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                                        <div className="text-sm text-gray-500">{patient.email}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{patient.dob}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{patient.phone}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {patient.chronicConditions.length > 0 ? (
                                            <div className="flex flex-wrap gap-1">
                                                {patient.chronicConditions.map((condition, idx) => (
                                                    <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                        {condition}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span className="text-sm text-gray-400">None</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{patient.lastVisit}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <Link to={`/patients/${patient.id}`} className="text-blue-600 hover:text-blue-900 mr-3">
                                            <EyeIcon className="h-5 w-5 inline" />
                                        </Link>
                                        <a href="#" className="text-green-600 hover:text-green-900">
                                            <PencilIcon className="h-5 w-5 inline" />
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredPatients.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No patients found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
