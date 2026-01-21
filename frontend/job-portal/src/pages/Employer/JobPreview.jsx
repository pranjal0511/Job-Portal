import React from 'react';
import { MapPin, Clock, DollarSign, Users, ArrowLeft, Building2 } from 'lucide-react';

const JobPreview = ({ data, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header Section */}
      <div className="p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {data.title || "Job Title Preview"}
            </h1>
            <div className="flex items-center text-gray-500 gap-2">
              <MapPin size={18} />
              <span className="text-lg">{data.location || "Location"}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all"
            >
              <ArrowLeft size={18} /> Back to Edit
            </button>
            <div className="p-3 border border-gray-200 rounded-xl">
              <Building2 className="text-gray-400" />
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-3 mb-8">
          <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-medium border border-blue-100">
            {data.category || "Design"}
          </span>
          <span className="px-4 py-1.5 bg-purple-50 text-purple-600 rounded-full text-sm font-medium border border-purple-100">
            {data.type || "Full-Time"}
          </span>
          <div className="flex items-center gap-2 text-gray-500 text-sm ml-2">
            <Clock size={16} />
            <span>Posted today</span>
          </div>
        </div>

        {/* Compensation Banner */}
        <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Compensation</p>
              <p className="text-xl font-bold text-gray-900">
                ${data.salaryMin || "0"} - ${data.salaryMax || "0"} <span className="text-sm font-normal text-gray-500">per year</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-100/50 px-4 py-2 rounded-full text-emerald-700 font-medium text-sm">
            <Users size={16} />
            Competitive
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-indigo-600 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-900">About This Role</h2>
            </div>
            <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100">
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {data.description || "Job description will appear here..."}
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-pink-500 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-900">What We're Looking For</h2>
            </div>
            <div className="bg-pink-50/20 rounded-2xl p-6 border border-pink-100/30">
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {data.requirements || "Requirements will appear here..."}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default JobPreview;