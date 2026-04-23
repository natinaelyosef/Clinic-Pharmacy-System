import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import {
    HomeIcon,
    UsersIcon,
    ClipboardDocumentIcon,
    CubeTransparentIcon,
    CurrencyDollarIcon,
    UserGroupIcon,
    BeakerIcon,
    ChartBarIcon,
    Cog6ToothIcon,
    Bars3Icon,
    XMarkIcon,
} from '@heroicons/react/24/outline';

const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Patients', href: '/patients', icon: UsersIcon },
    { name: 'Prescriptions', href: '/prescriptions', icon: ClipboardDocumentIcon },
    { name: 'Inventory', href: '/inventory', icon: CubeTransparentIcon },
    { name: 'POS', href: '/pos', icon: CurrencyDollarIcon },
    { name: 'Doctors', href: '/doctors', icon: UserGroupIcon },
    { name: 'Laboratory', href: '/laboratory', icon: BeakerIcon },
    { name: 'Reports', href: '/reports', icon: ChartBarIcon },
    { name: 'Admin', href: '/admin', icon: Cog6ToothIcon },
];

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-blue-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex h-16 items-center justify-between px-4 bg-blue-900">
                    <h1 className="text-white text-xl font-bold">Clinic Pharmacy</h1>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-gray-300 hover:text-white"
                    >
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>
                <nav className="mt-4 px-2 space-y-1">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            to={item.href}
                            className="group flex items-center px-2 py-2 text-base font-medium rounded-md text-gray-300 hover:bg-blue-700 hover:text-white"
                        >
                            <item.icon className="mr-4 h-6 w-6 flex-shrink-0" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main content */}
            <div className="lg:pl-64">
                {/* Top bar */}
                <header className="bg-white shadow-sm">
                    <div className="flex h-16 items-center justify-between px-4">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden text-gray-500 hover:text-gray-700"
                        >
                            <Bars3Icon className="h-6 w-6" />
                        </button>
                        <div className="ml-auto flex items-center space-x-4">
                            <span className="text-gray-700">Welcome, Admin</span>
                            <button className="bg-blue-800 text-white px-4 py-2 rounded-md hover:bg-blue-900">
                                Logout
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
