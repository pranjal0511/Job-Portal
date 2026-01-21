import React,{useContext} from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/Autocontext";

const Header = () => {
    const {isAuthenticated,user} = React.useContext(AuthContext);
    const navigate = useNavigate();

    console.log("isAuthenticated,user",isAuthenticated,user)

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="container mx-auto p-4 flex items-center justify-between h-16">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <Briefcase className="w-5 h-5 text-white " />
                        </div>
                        <span className="text-xl font-bold text-gray-900">JobPortal</span>
                    </div>
                </div>

                {/* Navigation Links - Hidden on mobile */}
                <nav className="hidden md:flex item-center space-x-6">
                    <a
                        onClick={() => navigate("/find-jobs")}
                        className="cursor-pointer text-gray-600 hover:text-gray-900 transition-colors font-medium"
                    >
                        Find Jobs
                    </a>

                    <a
                        onClick={() => {
                            navigate(
                                isAuthenticated && user.role === "employer"
                                    ? "/employer-dashboard" :
                                    "/login"
                            )
                        }}
                        className="cursor-pointer text-gray-600 hover:text-gray-900 transition-colors font-medium"
                    >
                        For Employers
                    </a>
                </nav>

                {/* Auth Buttons */}
                <div className="flex items-center space-x-3">
                    {isAuthenticated ? (
                        <div className="flex items-center space-x-3">
                            <span className="text-gray-700">Welcome, {user?.fullName}</span>
                            <a
                                href={
                                    user?.role === "employer"
                                        ? "/employer-dashboard"
                                        : "/find-jobs"
                                }
                                className="bg-linear-to-r from-blue-600 to-purple-600  text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-75 shadow-sm hover:shadow-md"
                            >
                                Dashboard
                            </a>
                        </div>
                    ) : (
                        <>
                            <a href="/login" className="text-gray-600 hover:text-gray-900 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-gray-500">
                                Login
                            </a>
                            <a href="/signup" className="bg-linear-to-r from-blue-600 to-purple-600  text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-75 shadow-sm hover:shadow-md">
                                SignUp
                            </a>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;