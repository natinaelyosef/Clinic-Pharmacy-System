import React from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function PrescriptionList() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Prescriptions</h1>
                <Link to="/prescriptions/create" className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                    <PlusIcon className="h-5 w-5 mr-2" />
                    New Prescription
                </Link>
            </div>
            <div className="bg-white shadow rounded-lg p-12 text-center">
                <p className="text-gray-500">Prescription list with filtering by status, doctor, date range.</p>
            </div>
        </div>
    );
}
