import { useEffect, useState } from "react";
import { Search, MapPin, Bookmark, Briefcase } from "lucide-react";
import { CATEGORIES, JOB_TYPES } from "../../utils/data";
import axiosInstance from "../../utils/axiosInstance";
import Header from "../LandingPage/components/Header";

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);

  /* ---------------- FETCH JOBS ---------------- */
  const fetchJobs = async () => {
    try {
      const { data } = await axiosInstance.get("/api/jobs");
      setJobs(data.jobs);
      setFilteredJobs(data.jobs);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  /* ---------------- FILTER LOGIC ---------------- */
  useEffect(() => {
    let temp = [...jobs];

    if (search) {
      temp = temp.filter((job) =>
        job.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (location) {
      temp = temp.filter((job) =>
        job.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (selectedCategories.length > 0) {
      temp = temp.filter((job) =>
        selectedCategories.includes(job.category)
      );
    }

    if (selectedTypes.length > 0) {
      temp = temp.filter((job) =>
        selectedTypes.includes(job.type)
      );
    }

    setFilteredJobs(temp);
  }, [search, location, selectedCategories, selectedTypes, jobs]);

  /* ---------------- HANDLERS ---------------- */
  const toggleCategory = (value) => {
    setSelectedCategories((prev) =>
      prev.includes(value)
        ? prev.filter((c) => c !== value)
        : [...prev, value]
    );
  };

  const toggleType = (value) => {
    setSelectedTypes((prev) =>
      prev.includes(value)
        ? prev.filter((t) => t !== value)
        : [...prev, value]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setSelectedCategories([]);
    setSelectedTypes([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">


      {/* SEARCH */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h1 className="text-2xl font-semibold">Find Your Dream Job</h1>
        <p className="text-gray-500 mb-4">
          Discover opportunities that match your passion
        </p>

        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex items-center border rounded-lg px-3 flex-1">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Job title, company, or keywords"
              className="w-full p-2 outline-none"
            />
          </div>

          <div className="flex items-center border rounded-lg px-3 w-full md:w-64">
            <MapPin className="w-4 h-4 text-gray-400" />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="w-full p-2 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* FILTERS */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold">Filter Jobs</h2>
            <button onClick={clearFilters} className="text-blue-600 text-sm">
              Clear All
            </button>
          </div>

          <div className="mb-4">
            <h3 className="font-medium mb-2">Category</h3>
            {CATEGORIES.map((cat) => (
              <label key={cat.value} className="flex gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.value)}
                  onChange={() => toggleCategory(cat.value)}
                />
                {cat.label}
              </label>
            ))}
          </div>

          <div>
            <h3 className="font-medium mb-2">Job Type</h3>
            {JOB_TYPES.map((type) => (
              <label key={type.value} className="flex gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type.value)}
                  onChange={() => toggleType(type.value)}
                />
                {type.label}
              </label>
            ))}
          </div>
        </div>

        {/* JOB LIST */}
        <div className="lg:col-span-3">
          <p className="text-sm text-gray-500 mb-3">
            Showing <b>{filteredJobs.length}</b> jobs
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredJobs.map((job) => (
              <div key={job._id} className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold text-blue-600">
                      {job.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {job.company?.name}
                    </p>
                  </div>
                  <Bookmark className="w-5 h-5 text-gray-400" />
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>

                <div className="flex gap-2 mt-3">
                  <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                    {job.type}
                  </span>
                  <span className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                    {job.category}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-400 mt-4">
                  <Briefcase className="w-4 h-4" />
                  ₹{job.salaryMin} – ₹{job.salaryMax}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobsPage;
