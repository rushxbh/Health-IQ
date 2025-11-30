import React from 'react';
import { ArrowLeft, Check, AlertTriangle, X, MapPin, Phone, Award, Building } from 'lucide-react';

const ProviderDetail = ({ provider, onBack }) => {
    if (!provider) return null;

    const discrepancies = provider.validation?.discrepancies || [];

    const getFieldStatus = (field) => {
        const discrepancy = discrepancies.find(d => d.field === field);
        return discrepancy ? 'error' : 'valid';
    };

    const FieldRow = ({ label, value, validatedValue, field, icon: Icon }) => {
        const status = getFieldStatus(field);
        const hasChange = value !== validatedValue && validatedValue;

        return (
            <div className="grid grid-cols-2 gap-8 py-4 border-b border-slate-100 last:border-0">
                {/* Original */}
                <div className="flex items-start space-x-3">
                    <div className="mt-1 text-slate-400">
                        <Icon className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">{label}</p>
                        <p className={`text-sm font-medium ${status === 'error' ? 'text-red-500 line-through decoration-red-500/50' : 'text-slate-700'}`}>
                            {value}
                        </p>
                    </div>
                </div>

                {/* Validated */}
                <div className="relative">
                    {status === 'error' && (
                        <div className="absolute -left-4 top-1/2 -translate-y-1/2">
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                        </div>
                    )}
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Validated Source</p>
                        <p className={`text-sm font-medium ${status === 'error' ? 'text-green-600' : 'text-slate-900'}`}>
                            {validatedValue || value}
                        </p>
                        {status === 'error' && (
                            <p className="text-xs text-amber-600 mt-1">
                                {discrepancies.find(d => d.field === field)?.issue}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <button
                onClick={onBack}
                className="flex items-center text-slate-500 hover:text-slate-900 mb-6 transition-colors"
            >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
            </button>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                            {provider.name.charAt(0)}
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900">{provider.name}</h1>
                            <p className="text-sm text-slate-500">NPI: {provider.npi}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-slate-500 mb-1">Confidence Score</p>
                        <div className="flex items-center justify-end space-x-2">
                            <span className={`text-3xl font-bold ${provider.validation?.confidence_score >= 90 ? 'text-green-600' : 'text-yellow-600'}`}>
                                {Math.round(provider.validation?.confidence_score)}%
                            </span>
                            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${provider.validation?.validation_status === 'Verified' ? 'bg-green-100 text-green-800' :
                                    provider.validation?.validation_status === 'Flagged' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                {provider.validation?.validation_status}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Comparison View */}
                <div className="grid grid-cols-2 bg-slate-100 border-b border-slate-200">
                    <div className="p-3 text-center font-semibold text-slate-600 text-sm uppercase tracking-wide">Input Data</div>
                    <div className="p-3 text-center font-semibold text-blue-600 text-sm uppercase tracking-wide bg-blue-50/50">AI Validated Data</div>
                </div>

                <div className="p-8">
                    <FieldRow
                        label="Full Name"
                        value={provider.name}
                        validatedValue={provider.name}
                        field="name"
                        icon={Building}
                    />
                    <FieldRow
                        label="NPI Number"
                        value={provider.npi}
                        validatedValue={provider.npi}
                        field="npi"
                        icon={Award}
                    />
                    <FieldRow
                        label="Specialty"
                        value={provider.specialty}
                        validatedValue={provider.specialty}
                        field="specialty"
                        icon={Award}
                    />
                    <FieldRow
                        label="Primary Address"
                        value={provider.address}
                        validatedValue={provider.address}
                        field="address"
                        icon={MapPin}
                    />
                    <FieldRow
                        label="Phone Number"
                        value={provider.phone}
                        validatedValue={provider.phone}
                        field="phone"
                        icon={Phone}
                    />
                    <FieldRow
                        label="License Status"
                        value={provider.license_status}
                        validatedValue={provider.license_status}
                        field="license_status"
                        icon={Award}
                    />
                </div>

                {/* Enrichment Section */}
                {provider.certifications && provider.certifications.length > 0 && (
                    <div className="p-8 border-t border-slate-200 bg-slate-50/50">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center">
                            <Award className="w-4 h-4 mr-2 text-purple-600" />
                            AI Enriched Data
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {provider.certifications.map((cert, i) => (
                                <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium border border-purple-200">
                                    {cert}
                                </span>
                            ))}
                            {provider.affiliations && provider.affiliations.map((aff, i) => (
                                <span key={i} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium border border-indigo-200">
                                    {aff}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProviderDetail;
