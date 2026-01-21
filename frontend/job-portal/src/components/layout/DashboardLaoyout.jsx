import { useState, useEffect, useContext } from "react";
import {
    Briefcase,
    Building2,
    LogOut,
    Menu,
    X,
    LucideLogOut,
    ChevronDown
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { NAVIGATION_MENU } from "../../utils/data";
import { AuthContext } from "../../context/Autocontext";
import ProfileDropdown from "./ProfileDropdown";

const DashboardLayout = ({ activeMenu ,children}) => {

    const { user, logout } = useContext(AuthContext);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeNavItem, setActiveNavItem] = useState(activeMenu || "dashboard");
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            if (!mobile) {
                setSidebarOpen(true);
            } else {
                setSidebarOpen(false);
            }
        };
        handleResize();

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = () => {
            if (profileDropdownOpen) {
                setProfileDropdownOpen(false);
            }
        };

        document.addEventListener("click", handleClickOutside);
        return () =>
            document.removeEventListener("click", handleClickOutside);
    }, [profileDropdownOpen]);

    const handleNavigation = (itemId) => {
        setActiveNavItem(itemId);
        navigate(`/${itemId}`);
        if (isMobile) {
            setSidebarOpen(false);
        }
    };

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const sidebarCollapsed = !isMobile && false;


    return (
        <div className="flex min-h-screen bg-[#F6F8FA]">
            {/* Sidebar */}
            {sidebarOpen && (
                <aside className="w-64 bg-white border-r px-4 py-6 border-b border-slate-200 flex flex-col h-screen">
                    {/* Logo */}
                    <div className="flex items-center gap-2 mb-8 px-2 border-b border-slate-200 pb-4">
                        <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                            JP
                        </div>
                        <span className="text-lg font-semibold">JobPortal</span>
                    </div>

                    {/* Navigation */}
                    <nav className="space-y-1 flex-1">
                        {NAVIGATION_MENU.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeNavItem === item.id;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => handleNavigation(item.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition ${isActive
                                        ? "bg-blue-50 text-blue-600 font-medium"
                                        : "text-gray-600 hover:bg-gray-100"
                                        }`}
                                >
                                    <Icon size={18} />
                                    {item.name}
                                </button>
                            );
                        })}
                    </nav>

                    {/* LOGOUT AT BOTTOM */}
                    <div className="pt-4 mt-auto">
                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                        >
                            <LucideLogOut size={18} />
                            Logout
                        </button>
                    </div>
                </aside>

            )}

            <div className="flex-1">
                <header className="h-20 bg-white shadow border-b  border-slate-200 flex items-center justify-between px-4 md:px-8">
                    <div className="flex items-center gap-4">
                        {/* Mobile toggle button */}
                        {isMobile && (
                            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
                                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        )}

                        {/* Welcome Message */}
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-bold text-gray-900 leading-tight">Welcome back!</h1>
                            <p className="text-gray-500 text-sm">Here's what's happening with your jobs today.</p>
                        </div>
                    </div>

                    {/* Profile Section */}
                    <div className="flex items-center space-x-3">
                        {/* Profile dropdown */}
                        <ProfileDropdown
                            isOpen={profileDropdownOpen}
                            onToggle={(e) => {
                                e.stopPropagation();
                                setProfileDropdownOpen(!profileDropdownOpen);
                            }}
                            avatar={user?.avatar || ""}
                            companyName={user?.name || ""}
                            email={user?.email || ""}
                            onLogout={logout}
                        />
                    </div>
                </header>

                <main className="p-6 text-gray-700 font-medium">{children}</main>
            </div>
        </div>
    );
};

export default DashboardLayout;