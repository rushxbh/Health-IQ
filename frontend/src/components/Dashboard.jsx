import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Users, DollarSign, ArrowRight, Clock, CheckCircle, AlertTriangle, Plus, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const [showNewValidationModal, setShowNewValidationModal] = useState(false);

    // Mock summary data
    const recentActivity = [
        { id: 1, type: 'validation', message: 'Dr. Sarah Smith verified successfully', time: '2 mins ago', status: 'success' },
        { id: 2, type: 'alert', message: 'License mismatch detected for Dr. John Doe', time: '15 mins ago', status: 'warning' },
        { id: 3, type: 'system', message: 'NPI Registry sync completed', time: '1 hour ago', status: 'info' },
        { id: 4, type: 'validation', message: 'Dr. Emily Chen added to queue', time: '2 hours ago', status: 'pending' },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Good Afternoon, Admin</h1>
                    <p className="text-slate-500 mt-2">Here's what's happening with your provider network today.</p>
                </div>
                <div className="flex space-x-3">
                    <Link to="/providers" className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors text-slate-700 shadow-sm">
                        View Directory
                    </Link>
                    <button className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-medium transition-colors flex items-center shadow-lg shadow-primary/20">
                        <Plus className="w-4 h-4 mr-2" /> Quick Validate
                    </button>
                </div>
            </div>

            {/* Hero Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { title: "Network Accuracy", value: "98.2%", trend: "+0.4% this week", icon: Activity, color: "text-primary", bg: "bg-primary/10" },
                    { title: "Pending Reviews", value: "12", trend: "4 urgent items", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
                    { title: "Est. Savings", value: "$42.5k", trend: "This month", icon: DollarSign, color: "text-secondary", bg: "bg-secondary/10" },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-slate-50 to-slate-100 rounded-bl-full -mr-8 -mt-8 -z-0"></div>
                        <div className="relative z-10">
                            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-4`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
                            <p className="text-sm font-medium text-slate-500 mt-1">{stat.title}</p>
                            <p className={`text-xs font-medium mt-4 ${stat.color} bg-white/50 inline-block px-2 py-1 rounded-lg`}>
                                {stat.trend}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity Feed */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-slate-900">Live Activity Feed</h2>
                        <button className="text-sm text-primary font-medium hover:text-primary-dark">View All</button>
                    </div>
                    <div className="space-y-6">
                        {recentActivity.map((item, i) => (
                            <div key={item.id} className="flex items-start space-x-4 group">
                                <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${item.status === 'success' ? 'bg-green-500' :
                                        item.status === 'warning' ? 'bg-amber-500' :
                                            item.status === 'info' ? 'bg-blue-500' : 'bg-slate-300'
                                    }`}></div>
                                <div className="flex-1 pb-6 border-b border-slate-50 group-last:border-0 group-last:pb-0">
                                    <p className="text-sm font-medium text-slate-900">{item.message}</p>
                                    <p className="text-xs text-slate-400 mt-1">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Quick Actions / Status */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-6"
                >
                    {/* System Status */}
                    <div className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold mb-4">System Status</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-300 text-sm">NPI Registry API</span>
                                    <span className="flex items-center text-xs font-bold text-green-400"><div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div> Operational</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-300 text-sm">State Board Scraper</span>
                                    <span className="flex items-center text-xs font-bold text-green-400"><div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div> Operational</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-300 text-sm">AI Scoring Engine</span>
                                    <span className="flex items-center text-xs font-bold text-green-400"><div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div> Operational</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Quick Actions</h3>
                        <div className="space-y-2">
                            <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors text-left group">
                                <span className="text-sm font-medium text-slate-700 group-hover:text-primary">Generate Compliance Report</span>
                                <FileText className="w-4 h-4 text-slate-400 group-hover:text-primary" />
                            </button>
                            <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors text-left group">
                                <span className="text-sm font-medium text-slate-700 group-hover:text-primary">Manage API Keys</span>
                                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
