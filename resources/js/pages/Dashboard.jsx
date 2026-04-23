import React from 'react';
import { Link } from 'react-router-dom';
import {
    UsersIcon,
    ClipboardDocumentIcon,
    CubeTransparentIcon,
    CurrencyDollarIcon,
    BeakerIcon,
    ChartBarIcon,
} from '@heroicons/react/24/outline';

const stats = [
    { name: "Today's Patients", value: '24', change: '+12%', icon: UsersIcon, color: 'bg-blue-500' },
    { name: 'Prescriptions Dispensed', value: '156', change: '+8%', icon: ClipboardDocumentIcon, color: 'bg-green-500' },
    { name: 'Low Stock Items', value: '12', change: '-3%', icon: CubeTransparentIcon, color: 'bg-yellow-500' },
    { name: "Today's Revenue", value: '$4,521', change: '+15%', icon: CurrencyDollarIcon, color: 'bg-purple-500' },
    { name: 'Pending Lab Results', value: '8', change: '-2%', icon: BeakerIcon, color: 'bg-red-500' },
    { name: 'Appointments Today', value: '32', change: '+5%', icon: ChartBarIcon, color: 'bg-indigo-500' },
];

const recentActivities = [
    { id: 1, type: 'prescription', description: 'Prescription #1234 dispensed to John Doe', time: '5 min ago' },
    { id: 2, type: 'patient', description: 'New patient registered: Jane Smith', time: '15 min ago' },
    { id: 3, type: 'inventory', description: 'Low stock alert: Paracetamol 500mg', time: '1 hour ago' },
    { id: 4, type: 'lab', description: 'Lab results ready for Patient #5678', time: '2 hours ago' },
    { id: 5, type: 'payment', description: 'Payment received: $125.00', time: '3 hours ago' },
];

export default function Dashboard() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <span className="text-sm text-gray-500">{new Date().toLocaleDateString()}</span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className={`flex-shrink-0 ${stat.color} rounded-md p-3`}>
                                    <stat.icon className="h-6 w-6 text-white" />
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">
                                            {stat.name}
                                        </dt>
                                        <dd className="text-lg font-semibold text-gray-900">
                                            {stat.value}
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-5 py-3">
                            <div className="text-sm">
                                <span className={stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                                    {stat.change}
                                </span>
                                <span className="text-gray-500"> from last week</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
                </div>
                <div className="p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <Link
                            to="/patients/create"
                            className="flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                        >
                            Register Patient
                        </Link>
                        <Link
                            to="/prescriptions/create"
                            className="flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                        >
                            New Prescription
                        </Link>
                        <Link
                            to="/pos"
                            className="flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700"
                        >
                            Point of Sale
                        </Link>
                        <Link
                            to="/laboratory"
                            className="flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700"
                        >
                            Lab Orders
                        </Link>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white shadow rounded-lg">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-medium text-gray-900">Recent Activity</h2>
                </div>
                <div className="flow-root">
                    <ul className="-my-5 divide-y divide-gray-200">
                        {recentActivities.map((activity) => (
                            <li key={activity.id} className="py-4">
                                <div className="flex items-center space-x-4">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate">
                                            {activity.description}
                                        </p>
                                    </div>
                                    <div className="inline-flex items-center text-sm text-gray-500">
                                        {activity.time}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
