import { useState } from "react";
import { employerFeatures, jobSeekerFeatures } from "../../../utils/data";

const Features = () => {
  const [activeTab, setActiveTab] = useState("jobseekers");

  const features =
    activeTab === "jobseekers" ? jobSeekerFeatures : employerFeatures;

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-6xl font-bold text-gray-900">
          Everything You Need to
        </h2>
        <span className="text-indigo-600 text-6xl font-bold block">
          Succeed
        </span>

        <p className="mt-6 text-gray-700 text-2xl max-w-3xl mx-auto">
          Whether you're looking for your next opportunity or the perfect
          candidate, we have the tools and features to make it happen.
        </p>

        {/* Tabs */}
        <div className="flex justify-center gap-12 mt-14">
          <button
            onClick={() => setActiveTab("jobseekers")}
            className={`text-xl font-semibold pb-2 relative ${
              activeTab === "jobseekers"
                ? "text-blue-600"
                : "text-gray-400"
            }`}
          >
            For Job Seekers
            {activeTab === "jobseekers" && (
              <span className="absolute left-0 -bottom-1 w-full h-1 bg-blue-500 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab("employers")}
            className={`text-xl font-semibold pb-2 relative ${
              activeTab === "employers"
                ? "text-purple-600"
                : "text-gray-400"
            }`}
          >
            For Employers
            {activeTab === "employers" && (
              <span className="absolute left-0 -bottom-1 w-full h-1 bg-purple-500 rounded-full" />
            )}
          </button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14 text-left">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className={`flex gap-4 p-6 rounded-2xl ${
                  activeTab === "employers"
                    ? "bg-purple-50"
                    : "bg-blue-50"
                }`}
              >
                <div
                  className={`p-3 rounded-xl h-fit ${
                    activeTab === "employers"
                      ? "bg-purple-200 text-purple-700"
                      : "bg-blue-200 text-blue-700"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {feature.title}
                  </h4>
                  <p className="mt-1 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
