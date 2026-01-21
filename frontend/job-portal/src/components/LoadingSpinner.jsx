import {Briefcase} from "lucide-react";

const LoadingSpinner = () => {
  return (
   <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-white via-blue-50 to-white relative overflow-hidden">

      {/* Centered Loading Content */}
      <div className="flex flex-col items-center space-y-8">

        {/* Progress Ring Container */}
        <div className="relative flex items-center justify-center">
          {/* Static Light Blue Background Ring */}
          <div className="w-24 h-24 rounded-full border-4 border-blue-100"></div>

          {/* Spinning Dark Blue Ring Section */}
          <div className="absolute w-24 h-24 rounded-full border-4 border-transparent border-t-blue-600 border-r-blue-600 animate-spin"></div>

          {/* Briefcase Icon */}
          <div className="absolute">
            <Briefcase size={32} className="text-blue-700 stroke-[1.5]" />
          </div>
        </div>

        {/* Text */}
        <p className="text-gray-700 text-xl font-medium tracking-tight">
          Finding amazing opportunities...
        </p>
      </div>

      {/* Decorative Red Bottom Border (Dashed) */}
      <div className="absolute bottom-0 left-0 w-full flex">
         {[...Array(10)].map((_, i) => (
           <div key={i} className="h-1.5 flex-1 mx-1 bg-red-500 rounded-full"></div>
         ))}
      </div>
    </div>
  )
}

export default LoadingSpinner