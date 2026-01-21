import React from 'react';
import { ChevronDown, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileDropdown = ({ isOpen, onToggle, avatar, companyName, email, onLogout }) => {
    const navigate = useNavigate();

    return (
        <div className="relative">
            {/* Trigger Button */}
            <button
                onClick={onToggle}
                className="flex items-center gap-3 p-1 rounded-lg hover:bg-gray-50 transition-colors group"
            >
                <div className="relative">
                    <img
                        src={avatar || "https://via.placeholder.com/40"}
                        alt="Profile"
                        className="w-10 h-10 rounded-lg object-cover border border-gray-200"
                    />
                </div>


                    <div className=" flex-col text-left hidden sm:flex">
                        <span className="text-sm font-semibold text-gray-900 leading-tight">
                            {companyName || "Alex William"}
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                            Employer
                        </span>
                    </div>

                <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div
                    className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in zoom-in duration-150"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* User Info Header */}
                    <div className="px-4 py-3 border-b border-gray-50">
                        <p className="text-sm font-semibold text-gray-900 leading-none mb-1">
                            {companyName || "Alex William"}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                            {email || "alex@timetoprogram.com"}
                        </p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1">
                        <button
                            onClick={() => {
                                navigate('/profile');
                                onToggle();
                            }}
                            className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            View Profile
                        </button>
                    </div>

                    <div className="border-t border-gray-50 mt-1">
                        <button
                            onClick={() => {
                                onLogout();
                                onToggle();
                            }}
                            className="w-full flex items-center px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors font-medium"
                        >
                            Sign out
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfileDropdown;