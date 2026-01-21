import React from 'react'
import {Briefcase} from "lucide-react";
const JobDashboardCard = ({job}) => {
    console.log("job",job)
    return (
        <div key={job.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                    <Briefcase size={20} />
                </div>
                <div>
                    <h4 className="font-semibold text-slate-800">{job.title}</h4>
                    <p className="text-xs text-gray-500">{job.location} • {job.createdAt}</p>
                </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full">
               {job.isClosed ? 'Closed' : 'Open'}
            </span>
        </div>
    )
}

export default JobDashboardCard