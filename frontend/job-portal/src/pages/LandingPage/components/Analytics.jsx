import React from "react";
import { motion } from "framer-motion";
import { Users, Briefcase, Target, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "2.4M+",
    title: "Active Users",
    growth: "+15%",
    bg: "bg-blue-100",
    text: "text-blue-600",
  },
  {
    icon: Briefcase,
    value: "150K+",
    title: "Jobs Posted",
    growth: "+22%",
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
  {
    icon: Target,
    value: "89K+",
    title: "Successful Hires",
    growth: "+18%",
    bg: "bg-green-100",
    text: "text-green-600",
  },
  {
    icon: TrendingUp,
    value: "94%",
    title: "Match Rate",
    growth: "+8%",
    bg: "bg-orange-100",
    text: "text-orange-600",
  },
];

const Analytics = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-6xl font-bold mb-4">
          Platform <span className="text-blue-600 text-6xl font-bold">Analytics</span>
        </h2>
        <p className="text-gray-500  mx-auto mb-12 text-2xl">
          Real-time insights and data-driven results that showcase the power of
          our platform in connecting talent with opportunities.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-md p-6 text-left relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-xl ${item.bg}`}
                  >
                    <Icon className={`w-6 h-6 ${item.text}`} />
                  </div>
                  <span className="text-green-600 text-sm font-semibold">
                    {item.growth}
                  </span>
                </div>

                <h3 className="text-3xl font-bold mb-1">{item.value}</h3>
                <p className="text-gray-500">{item.title}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Analytics;
