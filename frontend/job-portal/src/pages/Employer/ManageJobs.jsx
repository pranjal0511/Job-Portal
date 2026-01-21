import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Search, Plus, Edit2, XCircle, Trash2, Users, Loader2 } from "lucide-react";
import DashboardLaoyout from "../../components/layout/DashboardLaoyout";
import axiosInstance from "../../utils/axiosInstance";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for Search and Filtering
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const navigate = useNavigate();

  // Fetch Jobs from API
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("http://localhost:8080/api/jobs/get-jobs-employer");
      if (response.data.success) {
        setJobs(response.data.jobs);
      }
    } catch (err) {
      setError("Failed to fetch jobs. Please try again later.");
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Handle Search and Filter Logic
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // 1. Search Logic (Title or Company)
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (job.company?.name && job.company.name.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Status Filter Logic
      let matchesStatus = true;
      if (statusFilter === "Active") {
        matchesStatus = job.isClosed === false;
      } else if (statusFilter === "Closed") {
        matchesStatus = job.isClosed === true;
      }

      return matchesSearch && matchesStatus;
    });
  }, [jobs, searchQuery, statusFilter]);

  // Handle Job Deletion
  const handleDelete = async (jobId) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      const loadingToast = toast.loading("Deleting job...");
      try {
        const response = await axiosInstance.delete(`http://localhost:8080/api/jobs/${jobId}`);
        if (response.data.success) {
          toast.success("Job deleted successfully!", { id: loadingToast });
        } else {
          toast.error("Failed to delete job", { id: loadingToast });
        }
      } catch (err) {
        console.error("Delete Error:", err);
        toast.error("An error occurred while deleting.", { id: loadingToast });
      }
    }
  };

  // Handle Toggle Close Status
  const handleToggleClose = async (jobId) => {
    if (!window.confirm("Are you sure you want to change the status of this job?")) return;

    try {
      const response = await axiosInstance.put(`http://localhost:8080/api/jobs/${jobId}/toggle-close`);
      if (response.status === 200) {
        toast.success("Job status updated successfully");
        fetchJobs(); // Refresh the list locally
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Failed to update job status";
      toast.error(errorMessage);
    }
  };

  return (
    <DashboardLaoyout activeMenu="manage-jobs">
      <Toaster position="top-right" />
      <div className="p-6 mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Job Management</h1>
            <p className="text-gray-500 text-sm">Manage your job postings and track applications</p>
          </div>
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
            onClick={() => navigate("/post-job")}
          >
            <Plus size={18} />
            Add New Job
          </button>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search jobs by title or company..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="border border-gray-200 rounded-lg px-4 py-2 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All Status">All Status</option>
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <p className="text-sm text-gray-500 mb-4">
            {loading ? "Loading jobs..." : `Showing ${filteredJobs.length} jobs`}
          </p>

          {/* Table / Content */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="animate-spin text-blue-600" size={40} />
              </div>
            ) : error ? (
              <div className="text-center py-10 text-red-500">{error}</div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-20 text-gray-500">
                No jobs found matching your criteria.
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <th className="px-4 py-3 rounded-l-lg">Job Title</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Applicants</th>
                    <th className="px-4 py-3 rounded-r-lg text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredJobs.map((job) => (
                    <tr key={job._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <div className="font-medium text-gray-900">{job.title}</div>
                        <div className="text-xs text-gray-400">{job.company?.name || "N/A"}</div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          job.isClosed
                            ? "bg-red-100 text-red-600"
                            : "bg-green-100 text-green-600"
                        }`}>
                          {job.isClosed ? "Closed" : "Active"}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2 text-blue-600 font-semibold"
                        onClick={()=>navigate("/applicants", {state: {id: job._id}})}>
                          <Users size={16} />
                          {job.applicationCount || 0}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex justify-center gap-4">
                          <button
                            className="text-blue-500 hover:text-blue-700"
                            title="Edit"
                            onClick={() => navigate(`/post-job`, { state: { id: job._id } })}
                          >
                            <Edit2 size={18} />
                          </button>

                          <button
                            className={`${job.isClosed ? 'text-green-500 hover:text-green-700' : 'text-orange-500 hover:text-orange-700'} flex items-center gap-1 text-sm font-medium`}
                            title={job.isClosed ? "Reopen" : "Close"}
                            onClick={() => handleToggleClose(job._id)}
                          >
                            <XCircle size={18} /> {job.isClosed ? "Active" : "Close"}
                          </button>

                          <button
                            className="text-red-500 hover:text-red-700"
                            title="Delete"
                            onClick={() => handleDelete(job._id)}
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </DashboardLaoyout>
  );
};

export default ManageJobs;