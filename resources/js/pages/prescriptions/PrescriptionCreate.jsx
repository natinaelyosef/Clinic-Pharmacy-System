import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function PrescriptionCreate() {
    return (
        <div className="space-y-6">
            <div className="flex items-center">
                <Link to="/prescriptions" className="mr-4 text-gray-500 hover:text-gray-700">
                    <ArrowLeftIcon className="h-6 w-6" />
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Create E-Prescription</h1>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
                <p className="text-gray-500">Form for creating digital prescriptions with drug interaction checker.</p>
            </div>
        </div>
    );
}
