import React,{useContext} from "react";
import { motion } from "framer-motion";
import { Search, ArrowRight, Users, Building2, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/Autocontext";

const Hero = () => {
   const {isAuthenticated,user} = useContext(AuthContext);

    const navigate = useNavigate();

    const stats = [
        { icon: Users, label: "Active Users", value: "2.4M+" },
        { icon: Building2, label: "Companies", value: "50K+" },
        { icon: TrendingUp, label: "Jobs Posted", value: "150K+" },
    ];

    return (
        <section className="relative bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
            <div className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
                        >
                            Find Your Dream Job <br />
                            <span className="text-yellow-300">Faster & Smarter</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="mt-6 text-lg text-indigo-100 max-w-xl"
                        >
                            Connect with top companies, explore thousands of job opportunities,
                            and take the next step in your career.
                        </motion.p>

                        {/* Actions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="mt-8 flex flex-wrap gap-4"
                        >
                            <button
                                onClick={() => navigate("/find-jobs")}
                                className="inline-flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
                            >
                                <Search size={20} />
                                Find Jobs
                            </button>

                            {user?.role === "employer" && (
                                <button
                                    onClick={() => {
                                        navigate(
                                            isAuthenticated && user?.role === "employer"
                                                ? "/employer-dashboard"
                                                : "/login"
                                        );
                                    }}
                                    className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
                                >
                                    Post a Job
                                    <ArrowRight size={18} />
                                </button>
                            )}
                        </motion.div>
                    </div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                    >
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center"
                            >
                                <stat.icon className="mx-auto mb-3 text-yellow-300" size={32} />
                                <h3 className="text-2xl font-bold">{stat.value}</h3>
                                <p className="text-indigo-100 mt-1">{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
