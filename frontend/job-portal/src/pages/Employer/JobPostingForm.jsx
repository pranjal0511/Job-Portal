import { useState, useEffect } from "react";
import { useParams, useNavigate,useLocation } from "react-router-dom";
import DashboardLaoyout from "../../components/layout/DashboardLaoyout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { API_PATHS } from "../../utils/apiPaths";
import {
  MapPin,
  Briefcase,
  Eye,
  Send,
  Layers,
  DollarSign,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { CATEGORIES, JOB_TYPES } from "../../utils/data";
import axiosInstance from "../../utils/axiosInstance";
import JobPreview from "./JobPreview";

// Zod Schema for Validation
const jobSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  requirements: z.string().min(10, "Requirements are required"),
  location: z.string().min(2, "Location is required"),
  category: z.string().min(1, "Please select a category"),
  type: z.string().min(1, "Please select a job type"),
  salaryMin: z.coerce.number().min(0, "Min salary must be positive"),
  salaryMax: z.coerce.number().min(0, "Max salary must be positive"),
}).refine((data) => data.salaryMax >= data.salaryMin, {
  message: "Max salary cannot be less than min salary",
  path: ["salaryMax"],
});

const JobPostingForm = () => {
  const location = useLocation();
 const id = location.state?.id;
  console.log("id",id)
  const navigate = useNavigate();
  const isEditMode = !!id;
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      type: "Full-Time",
    }
  });

  const [showPreview, setShowPreview] = useState(false);
  const formData = watch();

  // 1. Fetch Job Data if in Edit Mode
  useEffect(() => {
    if (isEditMode) {
      const fetchJobData = async () => {
        try {
          // Replace with your specific GET endpoint if different
          const response = await axiosInstance.get(`${API_PATHS.JOBS.POST_JOB}/${id}`);
          if (response.data) {
            reset(response.data); // Prefill form with existing data
          }
        } catch (error) {
          console.error("Fetch Error:", error);
          toast.error("Failed to load job details for editing");
        }
      };
      fetchJobData();
    }
  }, [id, isEditMode, reset]);

  // 2. Unified Submit Handler (POST or PUT)
  const onSubmit = async (data) => {
    try {
      let response;
      if (isEditMode) {
        // API Call for Update (PUT)
        response = await axiosInstance.put(`${API_PATHS.JOBS.POST_JOB}/${id}`, data);
      } else {
        // API Call for Create (POST)
        response = await axiosInstance.post(API_PATHS.JOBS.POST_JOB, data);
      }

      if (response.status === 200 || response.status === 201) {
        toast.success(isEditMode ? "Job updated successfully!" : "Job posted successfully!");
        if (!isEditMode) reset();
        navigate("/employer-dashboard"); // Adjust this path to your jobs list page
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Something went wrong";
      toast.error(errorMessage);
    }
  };




  // If preview mode is active, show JobPreview
  if (showPreview) {
    return (
      <DashboardLaoyout activeMenu="post-job">
        <JobPreview data={formData} onBack={() => setShowPreview(false)} />
      </DashboardLaoyout>
    );
  }

  return (
    <DashboardLaoyout activeMenu="post-job">
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {isEditMode ? "Edit Job Posting" : "Post a New Job"}
            </h1>
            <p className="text-gray-500 text-sm">
              {isEditMode ? "Modify your job listing details" : "Fill out the form below to create your job posting"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPreview(true)}
            className="flex items-center gap-2 px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <Eye size={18} /> Preview
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Job Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                {...register("title")}
                placeholder="e.g., Senior Backend Developer"
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.title ? "border-red-500" : "border-gray-200"}`}
              />
            </div>
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                {...register("location")}
                placeholder="e.g., New York, NY"
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.location ? "border-red-500" : "border-gray-200"}`}
              />
            </div>
            {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <div className="relative">
                <Layers className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <select
                  {...register("category")}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg appearance-none bg-white outline-none focus:ring-2 focus:ring-blue-500 ${errors.category ? "border-red-500" : "border-gray-200"}`}
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
            </div>

            {/* Job Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Type *</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <select
                  {...register("type")}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg appearance-none bg-white outline-none focus:ring-2 focus:ring-blue-500 ${errors.type ? "border-red-500" : "border-gray-200"}`}
                >
                  <option value="">Select Type</option>
                  {JOB_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Description *</label>
            <textarea
              {...register("description")}
              rows={4}
              placeholder="React.js developer needed..."
              className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.description ? "border-red-500" : "border-gray-200"}`}
            ></textarea>
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
          </div>

          {/* Requirements */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Requirements *</label>
            <textarea
              {...register("requirements")}
              rows={4}
              placeholder="2 Years of experience..."
              className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.requirements ? "border-red-500" : "border-gray-200"}`}
            ></textarea>
            {errors.requirements && <p className="text-red-500 text-xs mt-1">{errors.requirements.message}</p>}
          </div>

          {/* Salary Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Salary Range *</label>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md">
              <div className="relative flex-1">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="number"
                  {...register("salaryMin")}
                  placeholder="Min"
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.salaryMin ? "border-red-500" : "border-gray-200"}`}
                />
              </div>
              <div className="relative flex-1">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="number"
                  {...register("salaryMax")}
                  placeholder="Max"
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.salaryMax ? "border-red-500" : "border-gray-200"}`}
                />
              </div>
            </div>
            {(errors.salaryMin || errors.salaryMax) && (
              <p className="text-red-500 text-xs mt-1">{errors.salaryMin?.message || errors.salaryMax?.message}</p>
            )}
          </div>

          <div className="flex justify-end pt-4 gap-3">
            {isEditMode && (
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
            <button
              disabled={isSubmitting}
              type="submit"
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-300"
            >
              <Send size={18} />
              {isSubmitting ? "Processing..." : isEditMode ? "Update Job" : "Post Job"}
            </button>
          </div>
        </form>
      </div>
    </DashboardLaoyout>
  );
};

export default JobPostingForm;