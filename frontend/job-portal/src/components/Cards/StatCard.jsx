import {TrendingUp} from "lucide-react";
const StatCard = ({ title, value, icon: Icon, trend, trendValue, color = "blue" }) => {
  // Mapping colors to Tailwind classes
  const colorVariants = {
    blue: "bg-blue-600",
    purple: "bg-purple-600",
    green: "bg-green-600",
    // Add more as needed
  };

  console.log("trendValue",trendValue)
  return (
    <div className={`${colorVariants[color]} rounded-2xl p-6 text-white shadow-lg flex justify-between items-start relative overflow-hidden`}>
      <div className="flex flex-col gap-1 z-10">
        <span className="text-blue-100 text-sm font-medium opacity-90">{title}</span>
        <h3 className="text-4xl font-bold mt-1">{value}</h3>

        {trend && (
          <div className="flex items-center gap-1 mt-2 text-sm font-medium">
            <TrendingUp size={16} />
            <span>{trendValue}</span>
          </div>
        )}
      </div>

      {/* Icon Container with Glassmorphism effect */}
      <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md border border-white/10">
        {Icon && <Icon size={28} className="text-white" strokeWidth={2} />}
      </div>
    </div>
  );
};

export default StatCard;