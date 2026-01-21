import React from 'react'
import { Briefcase } from "lucide-react";
import moment from 'moment';
const ApplicantDashboardCard = ({ applicant }) => {
    console.log("applicant", applicant)
    return (
        <div key={applicant.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4 ">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                    <Briefcase size={20} />
                </div>
                <div>
                    <h4 className="font-semibold text-slate-800">{applicant.applicant.name}</h4>
                    <p className="text-xs text-gray-500">{applicant.job.title}</p>
                </div>
            </div>
             <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full">
                    {moment(applicant.updatedAt).fromNow()}
                </span>
        </div>
    )
}

export default ApplicantDashboardCard