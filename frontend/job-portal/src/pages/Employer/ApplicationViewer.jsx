import React, { useEffect, useState } from "react";
import DashboardLaoyout from "../../components/layout/DashboardLaoyout";
import { ArrowLeft, Download, Eye } from "lucide-react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";

const ApplicationViewer = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const id = location.state?.id;
  console.log("id ",id )


  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await axiosInstance.get(
        `http://localhost:8080/api/applications/${id}`
      );

      console.log(" res", res)

      // If API returns single object → wrap in array
      const data = Array.isArray(res.data) ? res.data : [res.data];
      setApplications(data);
    } catch (error) {
      console.error("Failed to fetch applications", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLaoyout activeMenu="managed-jobs">
      <div className="p-6 space-y-6">

        {/* Header */}
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-md border hover:bg-gray-100">
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-xl font-semibold">Applications Overview</h1>
        </div>

        {/* Job Card */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl p-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">DevOps Engineer</h2>
            <div className="text-sm mt-1 flex gap-4 text-blue-100">
              <span>📍 Amsterdam, Netherlands</span>
              <span>🌍 Remote</span>
              <span>💼 IT & Software</span>
            </div>
          </div>
          <div className="bg-white/20 px-4 py-2 rounded-lg text-sm">
            {applications.length} Applications
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Loading applications...
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div
                key={app._id}
                className="bg-white rounded-xl border p-4 flex items-center justify-between"
              >
                {/* Left */}
                <div className="flex items-center gap-4">
                  <img
                    src={app.applicant?.avatar}
                    alt={app.applicant?.name}
                    className="w-12 h-12 rounded-full object-cover border"
                  />
                  <div>
                    <h3 className="font-medium">
                      {app.applicant?.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {app.applicant?.email}
                    </p>
                    <p className="text-xs text-gray-400">
                      Applied {new Date(app.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-3">
                  <span className="text-sm px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">
                    {app.status}
                  </span>

                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                    <Download size={16} />
                    Resume
                  </button>

                  <button className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">
                    <Eye size={16} />
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </DashboardLaoyout>
  );
};

export default ApplicationViewer;
