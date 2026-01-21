import { useEffect, useState } from "react";
import {
  Plus,
  Briefcase,
  Users,
  Building2,
  TrendingUp,
  CheckCircle2,
  TrendingDown,
  Clock,
  Settings
} from "lucide-react";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import DashboardLaoyout from "../../components/layout/DashboardLaoyout";
import LoadingSpinner from "../../components/LoadingSpinner";
import StatCard from "../../components/Cards/StatCard";
import JobDashboardCard from "../../components/layout/JobDashboardCard";
import ApplicantDashboardCard from "../../components/layout/ApplicantDashboardCard";

const EmployerDashboard = () => {
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const getDashboardOverView = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.OVERVIEW);

      console.log("response", response)
      if (response.status === 200) {
        setDashboardData(response.data);
      }
    } catch (error) {
      console.log("Error fetching dashboard overview:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDashboardOverView();
    return () => { }
  }, []);

  return (
    <DashboardLaoyout activeMenu='employer-dashboard'>
      {isLoading ? <LoadingSpinner /> :
        <div className=" space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard
              title="Active Jobs"
              value={dashboardData?.counts?.totalActiveJobs || 0}
              icon={Briefcase}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.activeJobs || 0}%`}
              color="blue"
            />

            <StatCard
              title="Total Applicants"
              value={dashboardData?.counts?.totalApplications || 0}
              icon={Users}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.activeJobs || 0}%`}
              color="green"
            />

            <StatCard
              title="Hired"
              value={dashboardData?.counts?.totalHired || 0}
              icon={CheckCircle2}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.activeJobs || 0}%`}
              color="purple"
            />
          </div>

          {/* Recent Activity Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Recent Job Posts Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Recent Job Posts</h3>
                  <p className="text-sm text-gray-500">Your latest job postings</p>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline"
                  onClick={() => navigate("/manage-jobs")}>View all</button>
              </div>

              <div className="space-y-4">
                {dashboardData?.data?.recentJobs.map((job, i) => (
                  <JobDashboardCard job={job} key={i} />
                ))}
              </div>
            </div>

            {/* Recent Applications Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Recent Applications</h3>
                  <p className="text-sm text-gray-500">Latest candidate applications</p>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline"
                  onClick={() => navigate("/manage-jobs")}>View all</button>
              </div>

              <div className="space-y-4">
                {dashboardData?.data?.recentApplications.map((applicant, i) => (
                  <ApplicantDashboardCard applicant={applicant} key={i} />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-800">Quick Actions</h2>
              <p className="text-sm text-gray-500">Common tasks to get you started</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Post New Job */}
              <button
                onClick={() => navigate("/post-job")}
                className="flex items-center p-4 border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50/30 transition-all group text-left"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <Plus className="w-5 h-5 text-blue-600" />
                </div>
                <span className="ml-4 font-semibold text-slate-700">Post New Job</span>
              </button>

              {/* Review Applications */}
              <button
                onClick={() => navigate("/manage-jobs")}
                className="flex items-center p-4 border border-gray-100 rounded-xl hover:border-green-200 hover:bg-green-50/30 transition-all group text-left"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-green-50 rounded-lg group-hover:bg-green-100 transition-colors">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <span className="ml-4 font-semibold text-slate-700">Review Applications</span>
              </button>

              {/* Company Settings */}
              <button
                onClick={() => navigate("/settings")}
                className="flex items-center p-4 border border-gray-100 rounded-xl hover:border-orange-200 hover:bg-orange-50/30 transition-all group text-left"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-orange-50 rounded-lg group-hover:bg-orange-100 transition-colors">
                  <Settings className="w-5 h-5 text-orange-600" />
                </div>
                <span className="ml-4 font-semibold text-slate-700">Company Settings</span>
              </button>
            </div>
          </div>
        </div>
      }
    </DashboardLaoyout>
  )
}

export default EmployerDashboard