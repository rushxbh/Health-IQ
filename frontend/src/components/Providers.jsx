import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, CheckCircle, XCircle, MoreHorizontal, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Providers = () => {
    const navigate = useNavigate();
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('All');

    useEffect(() => {
        fetchProviders();
    }, []);

    const fetchProviders = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/providers');
            setProviders(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching providers:", error);
            setLoading(false);
            // Fallback mock data
            setProviders([
                {
                    npi: "1234567890",
                    name: "Dr. Sarah Smith",
                    specialty: "Cardiology",
                    address: "123 Heart Way, New York, NY",
                    validation: { confidence_score: 95, validation_status: "Verified" }
                },
                {
                    npi: "9876543210",
                    name: "Dr. John Doe",
                    specialty: "Dermatology",
                    address: "456 Skin Ln, Los Angeles, CA",
                    validation: { confidence_score: 45, validation_status: "Flagged" }
                },
                {
                    npi: "1122334455",
                    name: "Dr. Emily Chen",
                    specialty: "Pediatrics",
                    address: "789 Kid St, Chicago, IL",
                    validation: { confidence_score: 88, validation_status: "Pending" }
                },
                {
                    npi: "5566778899",
                    name: "Dr. Michael Brown",
                    specialty: "Neurology",
                    address: "321 Brain Blvd, Boston, MA",
                    validation: { confidence_score: 92, validation_status: "Verified" }
                }
            ]);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Verified': return 'bg-health-100 text-primary-dark border border-health-100';
            case 'Flagged': return 'bg-red-50 text-red-700 border border-red-100';
            case 'Pending': return 'bg-amber-50 text-amber-700 border border-amber-100';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const filteredProviders = filterStatus === 'All'
        ? providers
        : providers.filter(p => p.validation?.validation_status === filterStatus);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Provider Directory</h1>
                    <p className="text-slate-500 mt-1">Manage and validate your healthcare provider network.</p>
                </div>
                <div className="flex space-x-3">
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors text-slate-600 flex items-center">
                        <Download className="w-4 h-4 mr-2" /> Export
                    </button>
                    <button className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-medium transition-colors flex items-center shadow-lg shadow-primary/20">
                        <Plus className="w-4 h-4 mr-2" /> Add Provider
                    </button>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by Name, NPI, or Specialty..."
                        className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                </div>

                <div className="flex space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                    {['All', 'Verified', 'Pending', 'Flagged'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterStatus === status
                                    ? 'bg-slate-900 text-white'
                                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 text-slate-500 text-xs uppercase font-medium border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4">Provider Name</th>
                                <th className="px-6 py-4">NPI / Specialty</th>
                                <th className="px-6 py-4">Location</th>
                                <th className="px-6 py-4">Validation Score</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredProviders.map((provider, index) => (
                                <motion.tr
                                    key={provider.npi}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="hover:bg-slate-50 transition-colors group"
                                >
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-900">{provider.name}</div>
                                        <div className="text-xs text-slate-400 mt-0.5">Last updated 2 days ago</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-slate-900">{provider.specialty}</div>
                                        <div className="text-xs text-slate-500 font-mono mt-0.5">{provider.npi}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate" title={provider.address}>
                                        {provider.address}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden min-w-[80px]">
                                                <div
                                                    className={`h-full rounded-full ${provider.validation?.confidence_score >= 90 ? 'bg-primary' : provider.validation?.confidence_score >= 70 ? 'bg-amber-500' : 'bg-red-500'}`}
                                                    style={{ width: `${provider.validation?.confidence_score}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-xs font-bold text-slate-700">{Math.round(provider.validation?.confidence_score)}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(provider.validation?.validation_status)}`}>
                                            {provider.validation?.validation_status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => navigate(`/dashboard/detail/${provider.npi}`, { state: { provider } })}
                                            className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                                        >
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination (Mock) */}
                <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-sm text-slate-500">Showing <span className="font-medium text-slate-900">1-{filteredProviders.length}</span> of <span className="font-medium text-slate-900">{filteredProviders.length}</span> results</p>
                    <div className="flex space-x-2">
                        <button className="px-3 py-1 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Providers;
