import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon, PencilIcon } from '@heroicons/react/24/outline';

export default function PatientView() {
    const { id } = useParams();
    
    // Mock patient data - in real app, fetch from API
    const patient = {
        id: 1,
        name: 'John Doe',
        dob: '1985-03-15',
        gender: 'Male',
        bloodType: 'O+',
        nationalId: '123-456-789',
        phone: '+1-555-0101',
        email: 'john@example.com',
        address: '123 Main Street, City, State 12345',
        chronicConditions: ['Diabetes Type 2'],
        allergies: ['Penicillin (Severe)', 'Peanuts (Moderate)'],
        emergencyContact: { name: 'Jane Doe', relationship: 'Spouse', phone: '+1-555-0102' },
        insurance: { provider: 'Blue Cross', policyNumber: 'BC123456', coPay: 20 },
        visitHistory: [
            { date: '2024-01-15', doctor: 'Dr. Smith', reason: 'Follow-up', diagnosis: 'Diabetes Management' },
            { date: '2023-12-10', doctor: 'Dr. Johnson', reason: 'Consultation', diagnosis: 'Hypertension' },
            { date: '2023-11-05', doctor: 'Dr. Smith', reason: 'Lab Review', diagnosis: 'Annual Checkup' },
        ],
        prescriptions: [
            { drug: 'Metformin 500mg', dosage: '1 tablet twice daily', prescribedDate: '2024-01-15', doctor: 'Dr. Smith' },
            { drug: 'Lisinopril 10mg', dosage: '1 tablet daily', prescribedDate: '2023-12-10', doctor: 'Dr. Johnson' },
        ],
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div className="flex items-center">
                    <Link to="/patients" className="mr-4 text-gray-500 hover:text-gray-700">
                        <ArrowLeftIcon className="h-6 w-6" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{patient.name}</h1>
                        <p className="text-sm text-gray-500">Patient ID: #{patient.id}</p>
                    </div>
                </div>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    <PencilIcon className="h-5 w-5 mr-2" />
                    Edit Profile
                </button>
            </div>

            {/* Alert Banner for Allergies */}
            {patient.allergies.length > 0 && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm text-red-700 font-semibold">Allergy Alert</p>
                            <p className="text-sm text-red-600 mt-1">{patient.allergies.join(', ')}</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Left Column - Patient Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Personal Information */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h2>
                        <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Date of Birth</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.dob}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Gender</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.gender}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Blood Type</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.bloodType}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">National ID</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.nationalId}</dd>
                            </div>
                        </dl>
                    </div>

                    {/* Contact Information */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
                        <dl className="space-y-4">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Phone</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.phone}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Email</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.email}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Address</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.address}</dd>
                            </div>
                        </dl>
                    </div>

                    {/* Medical Information */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Medical Information</h2>
                        <div className="space-y-4">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Chronic Conditions</dt>
                                <dd className="mt-2 flex flex-wrap gap-2">
                                    {patient.chronicConditions.map((condition, idx) => (
                                        <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                            {condition}
                                        </span>
                                    ))}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Allergies</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.allergies.join(', ')}</dd>
                            </div>
                        </div>
                    </div>

                    {/* Visit History */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Visit History</h2>
                        <div className="flow-root">
                            <ul className="-my-5 divide-y divide-gray-200">
                                {patient.visitHistory.map((visit, idx) => (
                                    <li key={idx} className="py-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{visit.reason}</p>
                                                <p className="text-sm text-gray-500">{visit.diagnosis}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-gray-900">{visit.date}</p>
                                                <p className="text-sm text-gray-500">{visit.doctor}</p>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Right Column - Sidebar */}
                <div className="space-y-6">
                    {/* Emergency Contact */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Emergency Contact</h2>
                        <dl className="space-y-3">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Name</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.emergencyContact.name}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Relationship</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.emergencyContact.relationship}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Phone</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.emergencyContact.phone}</dd>
                            </div>
                        </dl>
                    </div>

                    {/* Insurance */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Insurance</h2>
                        <dl className="space-y-3">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Provider</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.insurance.provider}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Policy Number</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.insurance.policyNumber}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Co-pay</dt>
                                <dd className="mt-1 text-sm text-gray-900">{patient.insurance.coPay}%</dd>
                            </div>
                        </dl>
                    </div>

                    {/* Current Prescriptions */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Current Prescriptions</h2>
                        <ul className="space-y-3">
                            {patient.prescriptions.map((rx, idx) => (
                                <li key={idx} className="text-sm">
                                    <p className="font-medium text-gray-900">{rx.drug}</p>
                                    <p className="text-gray-500">{rx.dosage}</p>
                                    <p className="text-xs text-gray-400 mt-1">Dr. {rx.doctor} - {rx.prescribedDate}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
                        <div className="space-y-2">
                            <Link to="/prescriptions/create" className="block w-full text-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm">
                                New Prescription
                            </Link>
                            <Link to="/laboratory" className="block w-full text-center px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 text-sm">
                                Order Lab Test
                            </Link>
                            <Link to="/pos" className="block w-full text-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 text-sm">
                                Process Payment
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
