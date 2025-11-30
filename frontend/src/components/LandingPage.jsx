import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Activity, Database, ArrowRight, CheckCircle, Heart, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary selection:text-white overflow-hidden">
            {/* Navigation */}
            <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center space-x-2"
                >
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                        <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900">HealthIQ</span>
                </motion.div>

                <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
                    <a href="#features" className="hover:text-primary transition-colors">Features</a>
                    <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
                    <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <Link
                        to="/dashboard"
                        className="px-6 py-2.5 bg-white text-slate-900 border border-slate-200 hover:border-primary hover:text-primary rounded-full text-sm font-medium transition-all shadow-sm hover:shadow-md"
                    >
                        Launch Dashboard
                    </Link>
                </motion.div>
            </nav>

            {/* Hero Section */}
            <header className="container mx-auto px-6 py-20 md:py-32 text-center relative">
                {/* Animated Background Blobs */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-light/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary-light/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-[-20%] left-[20%] w-[500px] h-[500px] bg-health-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-200 text-primary-dark text-sm font-medium mb-8 shadow-sm"
                >
                    <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                    New: Agentic AI Validation Engine
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-slate-900"
                >
                    Trust Your Provider Data. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Automate the Rest.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    HealthIQ uses advanced AI agents to validate, enrich, and monitor healthcare provider directories in real-time, ensuring compliance and reducing operational costs.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4"
                >
                    <Link
                        to="/dashboard"
                        className="group px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-semibold text-lg transition-all shadow-xl shadow-primary/20 flex items-center"
                    >
                        Start Validating
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 rounded-full font-semibold text-lg transition-all border border-slate-200 shadow-sm hover:shadow-md">
                        View Documentation
                    </button>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-4xl mx-auto"
                >
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-4xl font-bold text-slate-900 mb-1">99.8%</h3>
                        <p className="text-slate-500 font-medium">Accuracy Rate</p>
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-4xl font-bold text-slate-900 mb-1">2.4M+</h3>
                        <p className="text-slate-500 font-medium">Providers Validated</p>
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-4xl font-bold text-slate-900 mb-1">&lt; 200ms</h3>
                        <p className="text-slate-500 font-medium">Processing Latency</p>
                    </div>
                </motion.div>
            </header>

            {/* Feature Grid */}
            <section id="features" className="bg-white py-24 relative">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Why HealthIQ?</h2>
                        <p className="text-slate-500 max-w-xl mx-auto">Our agentic architecture outperforms traditional rule-based systems by adapting to new data sources and patterns.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: Activity, title: "Real-time Validation", desc: "Agents continuously cross-reference NPI Registry, State Boards, and DEA databases.", color: "text-primary", bg: "bg-primary/10" },
                            { icon: Database, title: "Smart Enrichment", desc: "Automatically append missing certifications, affiliations, and contact details.", color: "text-secondary", bg: "bg-secondary/10" },
                            { icon: CheckCircle, title: "Compliance Ready", desc: "Generate audit-ready reports for CMS and No Surprises Act compliance.", color: "text-green-600", bg: "bg-green-100" }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                whileHover={{ y: -5 }}
                                className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
                            >
                                <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
